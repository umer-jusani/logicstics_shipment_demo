import { GoogleMap, Marker,  } from '@react-google-maps/api'
import { useSelector } from 'react-redux'

const center = { lat: 37.7749, lng: -122.4194 }

const MapComponent = ({ coordinates }) => {
  const { mapLoaded } = useSelector((state) => state.appReducer)

  if (!mapLoaded) return <div>Loading map...</div>

  return (
    <GoogleMap
      mapContainerStyle={{
        width: '100%',
        height: '100%',
        minHeight: '600px',
      }}
      center={coordinates[1] ?? center}
      zoom={13}
    >
      {coordinates.map((coord, index) => (
        <Marker key={index} position={coord} />
      ))}
    </GoogleMap>
  )
}

export default MapComponent
