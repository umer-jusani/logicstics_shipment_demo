// import { useState, useEffect, useCallback, useRef } from 'react'
// import ApiManager from '../hoc/useApiManager'

// const useTender = (para) => {
//   const [data, setData] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [page, setPage] = useState(1)
//   const [hasMore, setHasMore] = useState(true)
//   const [totalPage, setTotalPages] = useState(true)
//   const observerRef = useRef(null)

//   const fetchTender = async () => {
//     if (para?.append && !hasMore) return

//     try {
//       setLoading(true)
//       const response = await ApiManager({
//         path: 'tender',
//         params: { ...para?.params, page },
//       })
//       const newTenders = response?.data?.response?.details || []
//       setTotalPages(response?.data?.response?.extra?.totalPages)
//       if (para?.append) {
//         setData((prevData) => [...prevData, ...newTenders])
//       } else {
//         setData(newTenders)
//       }
//       setHasMore(newTenders.length > 0)
//     } catch (error) {
//       console.log('🚀 ~ fetchTender ~ error:', error)
//       setHasMore(false)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const loadMore = () => {
//     if (!loading && hasMore) {
//       setPage((prevPage) => prevPage + 1)
//     }
//   }

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting && !loading) {
//           loadMore()
//         }
//       },
//       { threshold: 1.0 }
//     )

//     if (observerRef.current) {
//       observer.observe(observerRef.current)
//     }

//     return () => {
//       if (observerRef.current) {
//         observer.unobserve(observerRef.current)
//       }
//     }
//   }, [loading])

//   useEffect(() => {
//     setData([])
//     setPage(1)
//     setHasMore(true)
//   }, [JSON.stringify(para?.params)])

//   useEffect(() => {
//     fetchTender()
//   }, [page, JSON.stringify(para?.params)])

//   return {
//     tenders: data,
//     loading,
//     loadMore,
//     hasMore,
//     observerRef,
//     page,
//     totalPage,
//   }
// }

// export default useTender

import { useState, useEffect, useRef } from 'react'
import ApiManager from '../hoc/useApiManager'

const useTender = (para) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [totalPage, setTotalPages] = useState(true)
  const observerRef = useRef(null)

  const fetchTender = async () => {
    // if (para?.append && !hasMore) return

    try {
      if (para?.append && page > 1) {
        setIsLoadingMore(true)
      } else {
        setLoading(true)
      }

      const response = await ApiManager({
        path: 'tender',
        params: { ...para?.params, page },
      })
      const newTenders = response?.data?.response?.details || []
      setTotalPages(response?.data?.response?.extra?.totalPages)

      if (para?.append) {
        setData((prevData) => [...prevData, ...newTenders])
      } else {
        setData(newTenders)
      }

      setHasMore(newTenders.length > 0)
    } catch (error) {
      console.log('🚀 ~ fetchTender ~ error:', error)
      setHasMore(false)
    } finally {
      setLoading(false)
      setIsLoadingMore(false)
    }
  }

  const loadMore = (paginationPage) => {
    if (!loading && !isLoadingMore && hasMore) {
      setPage((prevPage) => paginationPage ?? prevPage + 1)
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && !isLoadingMore) {
          loadMore()
        }
      },
      { threshold: 1.0 }
    )

    if (observerRef.current) {
      observer.observe(observerRef.current)
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current)
      }
    }
  }, [loading, isLoadingMore])

  useEffect(() => {
    setData([])
    setPage(1)
    setHasMore(true)
  }, [JSON.stringify(para?.params)])

  useEffect(() => {
    fetchTender()
  }, [page, JSON.stringify(para?.params)])

  return {
    tenders: data,
    loading,
    isLoadingMore,
    loadMore,
    hasMore,
    observerRef,
    page,
    totalPage,
  }
}

export default useTender
