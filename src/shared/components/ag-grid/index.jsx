'use client'

import { ChatIcon } from '@/assests'
import ApiManager from '@/shared/hoc/useApiManager'
import ConfirmationModal from '@/shared/pure-components/ConfirmationModel/ConfirmationModel'
import { CircularProgress, IconButton, Typography } from '@mui/material'
import {
  ClientSideRowModelModule,
  ModuleRegistry,
  NumberFilterModule,
  RowDragModule,
  TextFilterModule,
  ValidationModule,
} from 'ag-grid-community'
import { AgGridReact } from 'ag-grid-react'
import { useCallback, useMemo, useState } from 'react'
import { SendMessageModal } from '..'
import { useRouter } from 'next/navigation'
import { useToast } from '@/shared/context/ToastContext'
import { useSelector } from 'react-redux'

ModuleRegistry.registerModules([
  TextFilterModule,
  NumberFilterModule,
  RowDragModule,
  ClientSideRowModelModule,
  ValidationModule,
])

export const GridExample = ({
  bidStatus,
  data,
  loading,
  getStatus,
  getTenderDetail,
  callBack,
}) => {
  const { user } = useSelector((state) => state.appReducer)
  const containerStyle = useMemo(
    () => ({ width: '100%', height: '30rem' }),
    [bidStatus]
  )
  const gridStyle = useMemo(() => ({ height: '100%', width: '100%' }), [])
  const [rowData, setRowData] = useState(data)
  const [open, setOpen] = useState(false)
  const [modalLoading, setModalLoading] = useState(false)
  const [bidData, setBidData] = useState(null)
  const [openMessageModal, setOpenMessageModal] = useState(false)
  const [originalPositions, setOriginalPositions] = useState({})
  const [message, setMessage] = useState('')
  const [messageLoading, setMessageLoading] = useState({
    chat: false,
    message: false,
  })
  const [selectedBid, setSelectedBid] = useState(null)
  const router = useRouter()
  const { showToast } = useToast()

  // Function to call your API
  const updateRowOrder = useCallback(
    async (updates) => {
      console.log(updates)
      try {
        const { data } = await ApiManager({
          path: `/bid/${updates.id}`,
          method: 'patch',
          params: {
            priority: updates.priority,
          },
        })
        console.log(data)
      } catch (error) {
        console.error('Error updating priority:', error)
      }
    },
    [bidStatus]
  )

  const onRowDragEnter = useCallback(
    (event) => {
      const positions = {}
      event.api.forEachNode((rowNode) => {
        positions[rowNode.data.id] = rowNode.rowIndex
      })
      setOriginalPositions(positions)
    },
    [bidStatus]
  )

  const onRowDragEnd = useCallback(
    async (event) => {
      const { node, overIndex, api } = event
      const draggedRowOriginalIndex = originalPositions[node.data.id]

      // console.log(event)
      if (overIndex === -1 || draggedRowOriginalIndex === overIndex) {
        return
      }
      await updateRowOrder({ id: node.data.id, priority: overIndex })
    },
    [originalPositions, updateRowOrder, bidStatus]
  )

  const columnDefs = [
    {
      headerName: 'Bid Amount',
      field: 'amount',
      valueFormatter: (params) => `$${params.value}`,
      filter: 'agNumberColumnFilter',
      rowDrag: true,
    },
    {
      headerName: 'Delivery Date',
      field: 'delivery_date',
      valueFormatter: (params) => new Date(params.value).toLocaleDateString(),
      filter: 'agDateColumnFilter',
    },
    {
      headerName: 'Transport Provide',
      field: 'transport_provide',
      cellRenderer: (params) => {
        return (
          <Typography
            textTransform={'capitalize'}
            variant="subtitle"
          >{`${params?.value}`}</Typography>
        )
      },
      filter: 'agTextColumnFilter',
    },
    {
      headerName: 'Bidder Name',
      valueGetter: (params) =>
        `${params.data.bidder.first_name} ${params.data.bidder.last_name}`,
      filter: 'agTextColumnFilter',
    },
    {
      headerName: 'Bidder Email',
      field: 'bidder.email',
      filter: 'agTextColumnFilter',
    },
    {
      headerName: 'Tender Title',
      field: 'tender.title',
      filter: 'agTextColumnFilter',
    },
    {
      headerName: 'Status',
      field: 'status',
      cellStyle: (params) => {
        if (params.value === 'approved') return { color: 'green' }
        if (params.value === 'rejected') return { color: 'red' }
        return { color: 'orange' }
      },
      filter: 'agTextColumnFilter',
    },
    {
      headerName: 'Actions',
      hide: user?.role === 'super_admin',
      cellRenderer: (params) => (
        <>
          <AcceptButtonRenderer
            bidStatus={bidStatus}
            params={params}
            setOpen={setOpen}
            setBidData={setBidData}
          />
        </>
      ),
      filter: false,
      sortable: false,
      width: 120,
      // pinned: 'right', // Optional: pin to right side of grid
    },
    {
      headerName: 'Chat',
      hide: user?.role === 'super_admin',
      cellRenderer: (params) => {
        return (
          <>
            {messageLoading?.chat &&
            params?.data?.bidder?.id === selectedBid?.bidder?.id ? (
              <CircularProgress size={25} sx={{ margin: 1 }} />
            ) : (
              <IconButton onClick={() => handleCreateChat(params?.data)}>
                <ChatIcon />
              </IconButton>
            )}
          </>
        )
      },
      filter: false,
      sortable: false,
      width: 120,
      // pinned: 'right', // Optional: pin to right side of grid
    },
  ]

  const defaultColDef = useMemo(() => {
    return {
      width: 200,
      filter: true,
    }
  }, [])

  const handleAccept = async (bidData) => {
    setModalLoading(true)
    // updateBidStatus(params.data.id, 'approved')
    try {
      const { data } = await ApiManager({
        path: `/bid/${bidData?.id}/accept`,
        method: 'patch',
      })
      callBack()
    } catch (error) {
      console.log(error)
    } finally {
      setOpen(false)
      setModalLoading(false)
    }
  }

  const handleCreateChat = async (params) => {
    setSelectedBid(params)
    setMessageLoading((prev) => ({ ...prev, chat: true }))
    try {
      const { data } = await ApiManager({
        path: `/chat/bid/${params?.id}`,
        method: 'get',
      })
      if (!data?.response?.details?.id) {
        setMessage('')
        setOpenMessageModal(true)
      } else {
        router.push(`/organization/chats?id=${data?.response?.details?.id}`)
      }
    } catch (error) {
      showToast(error?.response?.data?.message, 'error')
    } finally {
      setMessageLoading((prev) => ({ ...prev, chat: false }))
    }
  }

  const handleSendMessage = async () => {
    setMessageLoading((prev) => ({ ...prev, message: true }))
    try {
      const { data } = await ApiManager({
        path: `/chat`,
        method: 'post',
        params: {
          bid_id: selectedBid?.id,
          message,
        },
      })
      router.push(`/organization/chats?id=${data?.response?.details?.id}`)
    } catch (error) {
      showToast(error?.response?.data?.message, 'error')
    } finally {
      setMessageLoading((prev) => ({ ...prev, message: false }))
    }
  }

  return (
    <>
      <div style={containerStyle}>
        <div style={gridStyle}>
          <AgGridReact
            rowData={rowData}
            loading={loading}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowDragManaged={true}
            onRowDragEnter={(event) => onRowDragEnter(event)}
            onRowDragEnd={(event) => onRowDragEnd(event)}
            animateRows={true} // Optional: adds smooth animation when rows are reordered
          />
        </div>
      </div>

      <ConfirmationModal
        disclaimerText="Disclaimer: The amount will be deducted from your account."
        title="Accept Bid"
        open={open}
        close={() => {
          setOpen(false)
          setBidData(null)
        }}
        callBack={() => handleAccept(bidData)}
        matchText="Accept"
        isLoading={modalLoading}
      />
      {!!openMessageModal && (
        <SendMessageModal
          open={openMessageModal}
          isLoading={messageLoading?.message}
          handleChange={handleSendMessage}
          setValue={(val) => setMessage(val)}
          setOpen={setOpenMessageModal}
        />
      )}
    </>
  )
}

const AcceptButtonRenderer = ({ params, setOpen, setBidData, bidStatus }) => {
  return (
    <button
      onClick={() => {
        setOpen(true)
        setBidData(params.data)
      }}
      disabled={bidStatus ? true : false}
      style={{
        padding: '5px 10px',
        backgroundColor: bidStatus ? '#cccccc' : '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: bidStatus ? 'not-allowed' : 'pointer',
      }}
    >
      {bidStatus ? 'Accepted' : 'Accept'}
    </button>
  )
}
