import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  Link as MuiLink,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { SANTA_CRUZ_CENTER, DEFAULT_ZOOM, getDistrictName } from '../utils/geo';
import { useDevices } from '../hooks/useDevices';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const deviceIcon = new L.DivIcon({
  className: 'wati-device-marker',
  html: `<div class="wati-marker-dot"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, zoom ?? map.getZoom());
  }, [center, zoom, map]);
  return null;
}

function statusColor(status) {
  if (status === 'active') return '#4A9B8A';
  if (status === 'maintenance') return '#C77966';
  return '#747876';
}

export default function MapView({
  height = 'calc(100vh - 120px)',
  showFilters = true,
  interactive = true,
  selectedLocation = null,
  onLocationSelect = null,
  compact = false,
  hideDevices = false,
}) {
  const { devices, loading } = useDevices();
  const [geojson, setGeojson] = useState(null);
  const [districtFilter, setDistrictFilter] = useState('all');

  useEffect(() => {
    fetch('/geodata/santa-cruz-districts.geojson')
      .then((r) => r.json())
      .then(setGeojson)
      .catch(() => setGeojson(null));
  }, []);

  const districts = useMemo(() => {
    if (!geojson?.features) return [];
    return geojson.features
      .map((f) => f.properties?.name)
      .filter(Boolean);
  }, [geojson]);

  const filteredDevices = useMemo(() => {
    if (districtFilter === 'all' || !geojson) return devices;
    return devices.filter((d) => {
      const [lat, lng] = d.latLng;
      return getDistrictName(geojson, lat, lng) === districtFilter;
    });
  }, [devices, districtFilter, geojson]);

  const fillPalette = ['#4A9B8A', '#C46D5E', '#C77966', '#6BB5A6', '#A05548', '#747876'];

  const geoStyle = (feature) => {
    const idx = districts.indexOf(feature.properties?.name);
    return {
      fillColor: fillPalette[idx >= 0 ? idx % fillPalette.length : 0],
      color: '#4A9B8A',
      weight: 2,
      fillOpacity: 0.35,
    };
  };

  const onEachFeature = (feature, layer) => {
    layer.bindTooltip(feature.properties?.name ?? 'Distrito', {
      permanent: false,
      direction: 'center',
      className: 'district-tooltip',
    });
    layer.on({
      click: () => setDistrictFilter(feature.properties?.name ?? 'all'),
    });
  };

  const handleMapClick = (e) => {
    if (onLocationSelect) {
      onLocationSelect({ lat: e.latlng.lat, lng: e.latlng.lng });
    }
  };

  return (
    <Box sx={{ position: 'relative', height, width: '100%', borderRadius: 2, overflow: 'hidden' }}>
      {showFilters && districts.length > 0 && (
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            zIndex: 1000,
            bgcolor: 'background.paper',
            borderRadius: 2,
            p: 1.5,
            boxShadow: 2,
            minWidth: 200,
          }}
        >
          <FormControl size="small" fullWidth>
            <InputLabel>Distrito</InputLabel>
            <Select
              value={districtFilter}
              label="Distrito"
              onChange={(e) => setDistrictFilter(e.target.value)}
            >
              <MenuItem value="all">Todos los distritos</MenuItem>
              {districts.map((name) => (
                <MenuItem key={name} value={name}>
                  {name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            {loading ? 'Cargando dispositivos…' : `${filteredDevices.length} dispositivo(s)`}
          </Typography>
        </Box>
      )}

      <MapContainer
        center={selectedLocation ? [selectedLocation.lat, selectedLocation.lng] : SANTA_CRUZ_CENTER}
        zoom={compact ? 14 : DEFAULT_ZOOM}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={interactive}
        onClick={handleMapClick}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {selectedLocation && (
          <MapController center={[selectedLocation.lat, selectedLocation.lng]} zoom={compact ? 15 : 14} />
        )}
        {geojson && (
          <GeoJSON data={geojson} style={geoStyle} onEachFeature={onEachFeature} />
        )}
        {!hideDevices &&
          filteredDevices.map((device) => (
          <Marker key={device.id} position={device.latLng} icon={deviceIcon}>
            <Popup>
              <Typography variant="subtitle2" fontWeight={600}>
                {device.name}
              </Typography>
              <Chip
                size="small"
                label={device.status ?? 'unknown'}
                sx={{
                  mt: 0.5,
                  mb: 1,
                  bgcolor: statusColor(device.status),
                  color: '#fff',
                }}
              />
              <Typography variant="body2" color="text.secondary">
                ID: {device.id}
              </Typography>
              {!compact && device.userId && (
                <MuiLink component={Link} to={`/clients/${device.userId}`} variant="body2">
                  Ver cliente
                </MuiLink>
              )}
            </Popup>
          </Marker>
        ))}
        {selectedLocation && (onLocationSelect || hideDevices) && (
          <Marker position={[selectedLocation.lat, selectedLocation.lng]} />
        )}
      </MapContainer>
    </Box>
  );
}
