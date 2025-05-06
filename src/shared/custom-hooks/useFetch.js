import { useState, useEffect } from 'react'
import ApiManager from '../hoc/useApiManager'

const useFetch = ({ path, params = {} }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await ApiManager({ path, params })
      setData(response?.data?.response?.details)
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [path, JSON.stringify(params)])

  return { data, loading, error, refetch: fetchData }
}

export default useFetch
