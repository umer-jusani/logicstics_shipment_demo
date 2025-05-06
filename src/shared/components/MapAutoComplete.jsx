'use client'
import React, { use, useEffect, useState } from 'react'
import {
  GoogleMap,
  MarkerF,
  Circle,
} from '@react-google-maps/api'
import { Autocomplete, Box, CircularProgress, TextField } from '@mui/material'
import usePlacesAutocomplete, {
  getGeocode,
  getLatLng,
} from 'use-places-autocomplete'
import MapAutoCompleteSkeleton from './MapAutoCompleteSkeleton'
import { useSelector } from 'react-redux'

function MapAutocomplete({
  mapZoom = 16,
  coords,
  radius = 30,
  handleChange,
  height,
  disabled = false,
  label,
}) {
  const containerStyle = { width: '100%', height: height || '400px' }
  const defaultCenter = { lat: -3.745, lng: -38.523 }

  const [center, setCenter] = useState(coords || defaultCenter)
  const [place, setPlace] = useState(null)
  const [autocompleteValue, setAutocompleteValue] = useState('')
  const { mapLoaded } = useSelector((state) => state.appReducer)

  useEffect(() => {
    if (
      coords &&
      typeof coords.lat === 'number' &&
      typeof coords.lng === 'number' &&
      !isNaN(coords.lat) &&
      !isNaN(coords.lng)
    ) {
      setCenter({
        lat: parseFloat(coords.lat),
        lng: parseFloat(coords.lng),
      })
    }
  }, [coords])

  useEffect(() => {
    if (
      center &&
      typeof center.lat === 'number' &&
      typeof center.lng === 'number'
    ) {
      getPlaceFromLatLng(center.lat, center.lng)
    }
  }, [center])

  useEffect(() => {
    getCurrentLocation()
  }, [])

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      console.log('Geo location not supported')
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = parseFloat(position?.coords?.latitude)
          const lng = parseFloat(position?.coords?.longitude)

          if (!isNaN(lat) && !isNaN(lng)) {
            setCenter({ lat, lng })
          }
        },
        (error) => {
          console.error('Error getting location:', error)
          setCenter(defaultCenter) // Fallback to default center
        }
      )
    }
  }

  const handleAutocompleteChange = (e, value) => {
    setAutocompleteValue(value)
    clearSuggestions()
    if (value?.description) {
      getGeocode({ address: value.description })
        .then((results) => {
          if (results.length === 0) return

          const { lat, lng } = getLatLng(results[0])
          const parsedLat = parseFloat(lat)
          const parsedLng = parseFloat(lng)

          if (!isNaN(parsedLat) && !isNaN(parsedLng)) {
            handleChange({ latitude: parsedLat, longitude: parsedLng })
            setCenter({ lat: parsedLat, lng: parsedLng })
          }
        })
        .catch((error) => {
          console.error('Error getting geocode:', error)
        })
    }
  }

  const getPlaceFromLatLng = async (lat, lng) => {
    try {
      const parsedLat = parseFloat(lat)
      const parsedLng = parseFloat(lng)

      if (isNaN(parsedLat) || isNaN(parsedLng)) {
        console.error('Invalid lat/lng values:', { lat, lng })
        return
      }

      const results = await getGeocode({
        location: { lat: parsedLat, lng: parsedLng },
      })

      if (results.length > 0) {
        const placeId = results[0].place_id
        const address = results[0].formatted_address
        setPlace({ placeId, description: address })
        return placeId
      } else {
        console.warn('No address found for coordinates:', {
          lat: parsedLat,
          lng: parsedLng,
        })
        setPlace({ placeId: null, description: 'Unknown Location' }) // Handle empty result
        return null
      }
    } catch (error) {
      console.error('Error fetching Place ID:', error)
    }
  }

  const {
    ready,
    suggestions: { status, data, loading },
    setValue,
    clearSuggestions,
  } = usePlacesAutocomplete({ debounce: 300 })

  const handleInput = (e) => setValue(e.target.value)

  return mapLoaded && ready ? (
    <Box sx={{ position: 'relative' }}>
      <Autocomplete
        loading={loading}
        options={data}
        value={place}
        getOptionLabel={(option) => option?.description || ''}
        onChange={handleAutocompleteChange}
        fullWidth
        disabled={disabled}
        renderInput={(params) => (
          <TextField
            {...params}
            onChange={handleInput}
            value={autocompleteValue}
            sx={{ mb: 2 }}
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {loading ? (
                    <CircularProgress color="inherit" size={20} />
                  ) : null}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
      />
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={mapZoom}
      >
        <MarkerF
          position={center}
          draggable={!disabled}
          onDragEnd={(e) => {
            if (e.latLng) {
              const lat = parseFloat(e.latLng.lat())
              const lng = parseFloat(e.latLng.lng())

              if (!isNaN(lat) && !isNaN(lng) && lat !== 0 && lng !== 0) {
                const newCenter = { lat, lng }
                setCenter(newCenter)
                handleChange({
                  latitude: lat,
                  longitude: lng,
                })
              }
            } else {
              console.error('onDragEnd event is missing latLng')
            }
          }}
          options={{
            cursor: disabled ? 'not-allowed' : 'pointer',
          }}
        />
        <Circle
          center={center}
          radius={+radius}
          options={{
            fillColor: 'rgba(135, 206, 235, 0.3)',
            // strokeColor: "#1E90FF",
            strokeColor: 'transparent',
            strokeOpacity: 0.8,
            strokeWeight: 2,
            cursor: 'none',
          }}
        />
      </GoogleMap>
    </Box>
  ) : (
    <MapAutoCompleteSkeleton />
  )
}

export default React.memo(MapAutocomplete)
