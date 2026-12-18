import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Building,
  Info,
  ShieldCheck,
  Navigation,
  Loader2,
  MapPin,
  CheckCircle2,
  Crosshair,
  Sparkles,
  Search,
  Layers,
  RotateCcw,
  Compass,
  X,
  Radio,
  ExternalLink
} from 'lucide-react';
import L from 'leaflet';

interface MapPickerProps {
  address: string;
  setAddress: (address: string) => void;
}

interface SearchResult {
  place_id: string | number;
  display_name: string;
  lat: string;
  lon: string;
  type?: string;
}

interface ResolvedLocationInfo {
  placeTitle: string;
  areaLine: string;
  pincode: string;
  region: 'Goa';
  updatedAt: string;
}

// Goa center coordinates
const CITY_COORDINATES: Record<string, { coords: [number, number]; zoom: number }> = {
  'Goa': { coords: [15.4909, 73.8278], zoom: 11 }
};

// Verified exact Goa doorstep hotspots
const GOA_HOTSPOTS: Record<string, { coords: [number, number]; pincode: string; landmark: string }> = {
  'Panjim': { coords: [15.4909, 73.8278], pincode: '403001', landmark: 'Near Panjim Church Square & DB Bandodkar Marg' },
  'Miramar': { coords: [15.4820, 73.8072], pincode: '403001', landmark: 'Near Miramar Beach Circle' },
  'Dona Paula': { coords: [15.4526, 73.8027], pincode: '403004', landmark: 'Near Dona Paula Jetty & Viewpoint' },
  'Caranzalem (Karanjali)': { coords: [15.4694, 73.8077], pincode: '403002', landmark: 'Near Caranzalem Beach Road' },
  'Taleigao (Talegaon)': { coords: [15.4754, 73.8240], pincode: '403002', landmark: 'Near Taleigao Community Hall' },
  'Candolim': { coords: [15.5173, 73.7628], pincode: '403515', landmark: 'Near Candolim Beach Road' },
  'Calangute': { coords: [15.5439, 73.7553], pincode: '403516', landmark: 'Near Calangute Circle' },
  'Baga': { coords: [15.5553, 73.7516], pincode: '403516', landmark: 'Near Baga Beach' },
  'Anjuna': { coords: [15.5841, 73.7439], pincode: '403509', landmark: 'Near Anjuna Beach' },
  'Vagator': { coords: [15.5997, 73.7441], pincode: '403509', landmark: 'Near Vagator Hilltop' },
  'Porvorim': { coords: [15.5348, 73.8279], pincode: '403521', landmark: 'Near Porvorim Highway' },
  'Morjim / Mandrem': { coords: [15.6358, 73.7378], pincode: '403512', landmark: 'Near Morjim Beach' },
  'Margao': { coords: [15.2736, 73.9581], pincode: '403601', landmark: 'Near Margao Municipal Garden' },
  'Colva Beach': { coords: [15.2798, 73.9134], pincode: '403708', landmark: 'Near Colva Beach Circle' },
  'Benaulim': { coords: [15.2528, 73.9277], pincode: '403716', landmark: 'Near Benaulim Beach Road' },
  'Varca': { coords: [15.2215, 73.9371], pincode: '403721', landmark: 'Near Varca Church & Beach' },
  'Cavelossim': { coords: [15.1743, 73.9412], pincode: '403731', landmark: 'Near Cavelossim Beach Road' },
  'Mobor': { coords: [15.1536, 73.9465], pincode: '403731', landmark: 'Near Mobor Beach Peninsula' },
  'Majorda': { coords: [15.3087, 73.9125], pincode: '403713', landmark: 'Near Majorda Beach Road' },
  'Betalbatim': { coords: [15.2953, 73.9142], pincode: '403713', landmark: 'Near Betalbatim Beach' },
  'Utorda': { coords: [15.3208, 73.9041], pincode: '403713', landmark: 'Near Utorda Beach' },
  'Verna': { coords: [15.3607, 73.9333], pincode: '403722', landmark: 'Near Verna Plateau' },
  'Bogmalo': { coords: [15.3705, 73.8350], pincode: '403806', landmark: 'Near Bogmalo Beach' },
  'Vasco da Gama': { coords: [15.3982, 73.8113], pincode: '403802', landmark: 'Near Vasco City Center' },
  'Dabolim': { coords: [15.3808, 73.8314], pincode: '403801', landmark: 'Near Goa International Airport' },
  'Agonda': { coords: [15.0445, 73.9871], pincode: '403702', landmark: 'Near Agonda Beach' },
  'Palolem': { coords: [15.0100, 74.0232], pincode: '403702', landmark: 'Near Palolem Beach' },
  'Patnem': { coords: [14.9990, 74.0285], pincode: '403702', landmark: 'Near Patnem Beach' },
  'Canacona': { coords: [15.0176, 74.0457], pincode: '403702', landmark: 'Near Chaudi Market, Canacona' }
};

type GpsFrequencySeconds = 0 | 5 | 10 | 30;

const escapeHtml = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Haversine distance in meters between two lat/lng pairs
const distanceMeters = (a: [number, number], b: [number, number]) => {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371000;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const lat1 = toRad(a[0]);
  const lat2 = toRad(b[0]);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
};

// Luxury Custom Gold Leaflet Pin Icon
const createGoldIcon = () => {
  return L.divIcon({
    className: 'custom-gold-marker',
    html: `
      <div style="position: relative; width: 38px; height: 48px; transform: translate(-50%, -100%); pointer-events: none;">
        <div style="position: absolute; bottom: 2px; left: 50%; transform: translate(-50%, 50%); width: 24px; height: 10px; background: rgba(212, 175, 55, 0.5); border-radius: 50%; animation: pulse-ring 2s infinite ease-out;"></div>
        <div style="position: relative; width: 36px; height: 36px; background: linear-gradient(135deg, #f6e08f 0%, #d4af37 60%, #997316 100%); border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 22px rgba(212, 175, 55, 0.55), 0 3px 8px rgba(0,0,0,0.9); border: 2.5px solid #ffffff;">
          <div style="width: 14px; height: 14px; background-color: #0b0b0c; border-radius: 50%; margin: auto; transform: rotate(45deg); display: flex; align-items: center; justify-content: center;">
            <div style="width: 5px; height: 5px; background-color: #f6e08f; border-radius: 50%;"></div>
          </div>
        </div>
      </div>
    `,
    iconSize: [38, 48],
    iconAnchor: [19, 48],
    popupAnchor: [0, -48]
  });
};

export default function MapPicker({ address, setAddress }: MapPickerProps) {
  // Structured address fields (Goa)
  const [flatNo, setFlatNo] = useState('');
  const [buildingName, setBuildingName] = useState('Panjim City Center');
  const [landmark, setLandmark] = useState('Near Panjim Church Square & DB Bandodkar Marg');
  const [locality, setLocality] = useState('Panjim');
  const [city, setCity] = useState('Goa');
  const [pincode, setPincode] = useState('403001');

  const lastCompiledRef = useRef('');
  const emittedAddressesRef = useRef<Set<string>>(new Set());
  const initializedExternalRef = useRef(!address);

  // Search input state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  // GPS Coordinates, Accuracy & Live Refresh Frequency
  const [coords, setCoords] = useState<[number, number]>([15.4909, 73.8278]); // Default to Panjim, Goa
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [loadingGPS, setLoadingGPS] = useState(false);
  const [gpsFrequency, setGpsFrequency] = useState<GpsFrequencySeconds>(0);
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(
    '📍 Goa Map Ready: Tap any hotspot, search your resort/street, or use GPS for your exact location.'
  );
  const [statusType, setStatusType] = useState<'success' | 'info' | 'warning'>('info');

  const [resolvedInfo, setResolvedInfo] = useState<ResolvedLocationInfo>({
    placeTitle: 'Panjim, Goa',
    areaLine: 'Near Panjim Church Square & DB Bandodkar Marg',
    pincode: '403001',
    region: 'Goa',
    updatedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  });

  // Tile layer style toggle
  const [tileStyle, setTileStyle] = useState<'osm' | 'voyager'>('osm');

  // Leaflet map refs & request-frequency controllers
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const circleRef = useRef<L.Circle | null>(null);

  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchAbortRef = useRef<AbortController | null>(null);
  const reverseAbortRef = useRef<AbortController | null>(null);
  const reverseThrottleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastReverseTimeRef = useRef<number>(0);
  const lastGeocodedCoordsRef = useRef<[number, number] | null>(null);
  const reverseCacheRef = useRef<Map<string, {
    house: string;
    complex: string;
    localArea: string;
    landmarkPoint: string;
    pc: string;
    region: 'Goa';
    displayTitle: string;
    areaLine: string;
  }>>(new Map());

  const updateMarkerPopup = useCallback(
    (lat: number, lng: number, title: string, subline: string) => {
      if (!markerRef.current) return;
      const safeTitle = escapeHtml(title);
      const safeSub = escapeHtml(subline);
      const html = `
        <div style="font-family: sans-serif; font-size: 12px; color: #f4f4f5; font-weight: 600; padding: 2px; min-width: 190px;">
          <div style="color: #d4af37; font-size: 10px; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 2px;">Exact Doorstep Pin</div>
          <div style="font-size: 13px; font-weight: 700; color: #ffffff;">${safeTitle}</div>
          <div style="font-size: 11px; color: #a1a1aa; margin-top: 2px;">${safeSub}</div>
          <div style="font-size: 10px; font-family: monospace; color: #34d399; margin-top: 4px;">GPS: ${lat.toFixed(6)}, ${lng.toFixed(6)}</div>
        </div>
      `;
      markerRef.current.setPopupContent(html);
      markerRef.current.openPopup();
    },
    []
  );

  const setAddressRef = useRef(setAddress);
  setAddressRef.current = setAddress;
  const coordsRef = useRef(coords);
  coordsRef.current = coords;
  const [coordLat, coordLng] = coords;

  // 1. Compile clean, structured address format with GPS metadata
  useEffect(() => {
    if (!initializedExternalRef.current) {
      return;
    }

    const parts = [
      flatNo.trim() ? `Flat/Room: ${flatNo.trim()}` : '',
      buildingName.trim() ? buildingName.trim() : '',
      landmark.trim() ? `Landmark: ${landmark.trim()}` : '',
      locality.trim() ? locality.trim() : '',
      city ? city : '',
      pincode.trim() ? `Pincode: ${pincode.trim()}` : ''
    ].filter(Boolean);

    if (coordLat && coordLng) {
      const latStr = coordLat.toFixed(6);
      const lngStr = coordLng.toFixed(6);
      parts.push(`GPS Coordinates: ${latStr}, ${lngStr}`);
      parts.push(`Google Maps Link: https://www.google.com/maps?q=${latStr},${lngStr}`);
    }

    const compiled = parts.join(', ');
    if (compiled && compiled !== lastCompiledRef.current) {
      lastCompiledRef.current = compiled;
      if (emittedAddressesRef.current.size > 30) {
        emittedAddressesRef.current.clear();
      }
      emittedAddressesRef.current.add(compiled);
      setAddressRef.current(compiled);
    }
  }, [flatNo, buildingName, landmark, locality, city, pincode, coordLat, coordLng]);

  // 2. Parse external address changes back to fields ONLY when not emitted by this component
  useEffect(() => {
    if (!address) {
      initializedExternalRef.current = true;
      return;
    }
    if (address === lastCompiledRef.current || emittedAddressesRef.current.has(address)) {
      initializedExternalRef.current = true;
      return;
    }

    initializedExternalRef.current = true;

    const gpsMatch = address.match(/GPS Coordinates:\s*(-?\d+\.\d+),\s*(-?\d+\.\d+)/);
    if (gpsMatch) {
      const lat = parseFloat(gpsMatch[1]);
      const lng = parseFloat(gpsMatch[2]);
      if (!isNaN(lat) && !isNaN(lng)) {
        const [curLat, curLng] = coordsRef.current;
        if (Math.abs(curLat - lat) > 0.0001 || Math.abs(curLng - lng) > 0.0001) {
          setCoords([lat, lng]);
        }
      }
    }

    const segments = address.split(',').map(s => s.trim());
    if (segments.length >= 2) {
      segments.forEach(seg => {
        if (seg.startsWith('Flat/Room:')) {
          const val = seg.replace('Flat/Room:', '').trim();
          setFlatNo(prev => prev || val);
        } else if (seg.startsWith('Landmark:')) {
          const val = seg.replace('Landmark:', '').trim();
          setLandmark(prev => prev || val);
        } else if (seg.startsWith('Pincode:')) {
          const val = seg.replace('Pincode:', '').trim();
          setPincode(prev => prev || val);
        } else if (seg === 'Goa') {
          setCity(prev => (prev === 'Goa' ? prev : 'Goa'));
        }
      });
    }
  }, [address]);

  // Helper to get active Tile Layer URL
  const getTileLayer = (style: 'osm' | 'voyager') => {
    if (style === 'voyager') {
      return L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: ['a', 'b', 'c', 'd'],
        attribution: '&copy; OpenStreetMap contributors'
      });
    }
    return L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      subdomains: ['a', 'b', 'c'],
      attribution: '&copy; OpenStreetMap contributors'
    });
  };

  // Apply parsed reverse-geocode payload cleanly to state & map popup
  const applyResolvedLocation = useCallback(
    (
      lat: number,
      lng: number,
      payload: {
        house: string;
        complex: string;
        localArea: string;
        landmarkPoint: string;
        pc: string;
        region: 'Goa';
        displayTitle: string;
        areaLine: string;
      },
      presetOverride?: { locality?: string; pincode?: string; landmark?: string }
    ) => {
      const finalLocality = presetOverride?.locality || payload.localArea || payload.complex || 'Goa';
      const finalPincode = payload.pc || presetOverride?.pincode || '';
      const finalLandmark = payload.landmarkPoint
        ? `Near ${payload.landmarkPoint}`
        : presetOverride?.landmark || (payload.complex ? `Near ${payload.complex}` : '');
      const finalBuilding = payload.complex || finalLocality;

      if (payload.house) setFlatNo(payload.house);
      setBuildingName(finalBuilding);
      setLocality(finalLocality);
      if (finalLandmark) setLandmark(finalLandmark);
      if (finalPincode) setPincode(finalPincode);
      setCity('Goa');

      const nowStr = new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      setResolvedInfo({
        placeTitle: payload.displayTitle || `${finalLocality}, ${payload.region}`,
        areaLine: payload.areaLine || `${finalBuilding}, ${payload.region}`,
        pincode: finalPincode,
        region: payload.region,
        updatedAt: nowStr
      });

      updateMarkerPopup(
        lat,
        lng,
        payload.displayTitle || `${finalLocality}, ${payload.region}`,
        payload.areaLine || finalLandmark || payload.region
      );

      setStatusType('success');
      setStatusMessage(
        `✅ Exact location pinned: ${payload.displayTitle || finalLocality} (${payload.region}${finalPincode ? ` • ${finalPincode}` : ''})`
      );
      lastGeocodedCoordsRef.current = [lat, lng];
    },
    [updateMarkerPopup]
  );

  // 6. Rate-limit safe Reverse Geocoding with Nominatim -> Photon -> BigDataCloud fallback
  const executeReverseGeocode = useCallback(
    async (
      lat: number,
      lng: number,
      presetOverride?: { locality?: string; pincode?: string; landmark?: string }
    ) => {
      const cacheKey = `${lat.toFixed(4)},${lng.toFixed(4)}`;
      const cached = reverseCacheRef.current.get(cacheKey);
      if (cached) {
        applyResolvedLocation(lat, lng, cached, presetOverride);
        setIsReverseGeocoding(false);
        return;
      }

      if (reverseAbortRef.current) {
        reverseAbortRef.current.abort();
      }
      const controller = new AbortController();
      reverseAbortRef.current = controller;
      const timeoutId = setTimeout(() => controller.abort(), 7000);

      setIsReverseGeocoding(true);
      lastReverseTimeRef.current = Date.now();

      try {
        // Primary: OpenStreetMap Nominatim (zoom=18 for street/building precision)
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/json' }
          }
        );

        if (res.ok) {
          const data = await res.json();
          if (data && data.address) {
            const addr = data.address;
            const house = addr.house_number || addr.room || addr.suite || '';
            const complex =
              addr.building ||
              addr.hotel ||
              addr.resort ||
              addr.apartment ||
              addr.road ||
              addr.pedestrian ||
              addr.neighbourhood ||
              '';
            const localArea =
              addr.neighbourhood ||
              addr.suburb ||
              addr.village ||
              addr.town ||
              addr.city ||
              addr.county ||
              '';
            const landmarkPoint =
              addr.amenity || addr.tourism || addr.historic || addr.leisure || addr.shop || addr.road || '';
            const pc = addr.postcode || '';
            const region: 'Goa' = 'Goa';

            const displayTitle = [complex, localArea].filter(Boolean).slice(0, 2).join(', ') || 'Goa Pin';
            const areaLine = [addr.road, localArea, 'Goa'].filter(Boolean).join(', ');

            const payload = {
              house,
              complex,
              localArea,
              landmarkPoint,
              pc,
              region,
              displayTitle,
              areaLine
            };
            reverseCacheRef.current.set(cacheKey, payload);
            clearTimeout(timeoutId);
            applyResolvedLocation(lat, lng, payload, presetOverride);
            setIsReverseGeocoding(false);
            return;
          }
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          clearTimeout(timeoutId);
          return;
        }
      }

      // Fallback 1: Photon reverse geocoder (no 1req/s CORS throttle)
      try {
        const photonRes = await fetch(
          `https://photon.komoot.io/reverse?lat=${lat}&lon=${lng}&lang=en`,
          { signal: controller.signal }
        );
        if (photonRes.ok) {
          const pData = await photonRes.json();
          const feat = pData?.features?.[0]?.properties;
          if (feat) {
            const house = feat.housenumber || '';
            const complex = feat.name || feat.street || '';
            const localArea = feat.locality || feat.district || feat.city || feat.county || '';
            const landmarkPoint = feat.street || feat.name || '';
            const pc = feat.postcode || '';
            const region: 'Goa' = 'Goa';
            const displayTitle = [complex, localArea].filter(Boolean).slice(0, 2).join(', ') || 'Goa Pin';
            const areaLine = [feat.street, localArea, region].filter(Boolean).join(', ');

            const payload = {
              house,
              complex,
              localArea,
              landmarkPoint,
              pc,
              region,
              displayTitle,
              areaLine
            };
            reverseCacheRef.current.set(cacheKey, payload);
            clearTimeout(timeoutId);
            applyResolvedLocation(lat, lng, payload, presetOverride);
            setIsReverseGeocoding(false);
            return;
          }
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          clearTimeout(timeoutId);
          return;
        }
      }

      // Fallback 2: BigDataCloud client reverse geocode
      try {
        const bdcRes = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
          { signal: controller.signal }
        );
        if (bdcRes.ok) {
          const bData = await bdcRes.json();
          const localArea = bData.locality || bData.city || '';
          const region: 'Goa' = 'Goa';
          const payload = {
            house: '',
            complex: localArea || 'Goa Doorstep',
            localArea: localArea || region,
            landmarkPoint: localArea,
            pc: bData.postcode || '',
            region,
            displayTitle: localArea ? `${localArea}, Goa` : 'Goa',
            areaLine: `${localArea || 'Goa'}, Goa`
          };
          reverseCacheRef.current.set(cacheKey, payload);
          clearTimeout(timeoutId);
          applyResolvedLocation(lat, lng, payload, presetOverride);
          setIsReverseGeocoding(false);
          return;
        }
      } catch {
        // Ignore and use exact GPS fallback below
      }

      clearTimeout(timeoutId);
      const fallbackRegion: 'Goa' = 'Goa';
      const fallbackPayload = {
        house: '',
        complex: presetOverride?.locality || `Doorstep Pin (${lat.toFixed(5)}, ${lng.toFixed(5)})`,
        localArea: presetOverride?.locality || fallbackRegion,
        landmarkPoint: presetOverride?.landmark || '',
        pc: presetOverride?.pincode || '',
        region: fallbackRegion,
        displayTitle: presetOverride?.locality ? `${presetOverride.locality}, Goa` : 'Goa GPS Pin',
        areaLine: `Exact Coordinates: ${lat.toFixed(6)}, ${lng.toFixed(6)}`
      };
      applyResolvedLocation(lat, lng, fallbackPayload, presetOverride);
      setIsReverseGeocoding(false);
    },
    [applyResolvedLocation]
  );

  // Throttled wrapper respecting >=1000ms frequency so rapid drags/clicks always resolve cleanly
  const reverseGeocode = useCallback(
    (
      lat: number,
      lng: number,
      presetOverride?: { locality?: string; pincode?: string; landmark?: string }
    ) => {
      if (reverseThrottleTimerRef.current) {
        clearTimeout(reverseThrottleTimerRef.current);
      }
      const elapsed = Date.now() - lastReverseTimeRef.current;
      const waitMs = Math.max(0, 1000 - elapsed);

      if (waitMs === 0) {
        executeReverseGeocode(lat, lng, presetOverride);
      } else {
        setIsReverseGeocoding(true);
        reverseThrottleTimerRef.current = setTimeout(() => {
          executeReverseGeocode(lat, lng, presetOverride);
        }, waitMs);
      }
    },
    [executeReverseGeocode]
  );

  const handleMapCoordinateSelection = useCallback(
    (lat: number, lng: number, shouldGeocode = true) => {
      setCoords([lat, lng]);
      setAccuracy(null);
      if (shouldGeocode) {
        reverseGeocode(lat, lng);
      }
    },
    [reverseGeocode]
  );

  // 3. Initialize Leaflet Live Map instance centered on Goa
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const initialCoords: [number, number] = [15.4909, 73.8278];
    const map = L.map(mapContainerRef.current, {
      center: initialCoords,
      zoom: 12,
      zoomControl: true,
      attributionControl: false
    });

    const initialLayer = getTileLayer(tileStyle);
    initialLayer.addTo(map);
    tileLayerRef.current = initialLayer;

    const marker = L.marker(initialCoords, {
      icon: createGoldIcon(),
      draggable: true,
      autoPan: true
    }).addTo(map);

    marker.bindPopup(
      `<div style="font-family: sans-serif; font-size: 12px; color: #f4f4f5; font-weight: 600; padding: 2px;">
        <div style="color: #d4af37; font-size: 10px; text-transform: uppercase;">Goa Default Pin</div>
        <strong>Panjim, Goa</strong><br/>
        <span style="font-size: 10px; font-family: monospace; color: #34d399;">GPS: 15.490900, 73.827800</span>
      </div>`
    );

    marker.on('dragend', () => {
      const position = marker.getLatLng();
      handleMapCoordinateSelection(position.lat, position.lng, true);
    });

    map.on('click', (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      marker.setLatLng([lat, lng]);
      handleMapCoordinateSelection(lat, lng, true);
    });

    mapInstanceRef.current = map;
    markerRef.current = marker;

    const invalidate = () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    };

    requestAnimationFrame(invalidate);
    const t1 = setTimeout(invalidate, 100);
    const t2 = setTimeout(invalidate, 400);
    const t3 = setTimeout(invalidate, 1000);

    window.addEventListener('resize', invalidate);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && mapContainerRef.current) {
      resizeObserver = new ResizeObserver(() => invalidate());
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
      if (reverseThrottleTimerRef.current) clearTimeout(reverseThrottleTimerRef.current);
      if (searchAbortRef.current) searchAbortRef.current.abort();
      if (reverseAbortRef.current) reverseAbortRef.current.abort();
      window.removeEventListener('resize', invalidate);
      if (resizeObserver) resizeObserver.disconnect();
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        tileLayerRef.current = null;
        markerRef.current = null;
        circleRef.current = null;
      }
    };
  }, []);

  // 4. Update tile layer when style toggles
  useEffect(() => {
    if (mapInstanceRef.current && tileLayerRef.current) {
      mapInstanceRef.current.removeLayer(tileLayerRef.current);
      const newLayer = getTileLayer(tileStyle);
      newLayer.addTo(mapInstanceRef.current);
      tileLayerRef.current = newLayer;
    }
  }, [tileStyle]);

  // 5. Sync marker and GPS accuracy ring whenever coords change
  useEffect(() => {
    if (mapInstanceRef.current && markerRef.current && coords) {
      markerRef.current.setLatLng(coords);

      if (accuracy && mapInstanceRef.current) {
        if (circleRef.current) {
          circleRef.current.setLatLng(coords);
          circleRef.current.setRadius(accuracy);
        } else {
          circleRef.current = L.circle(coords, {
            radius: accuracy,
            color: '#d4af37',
            fillColor: '#d4af37',
            fillOpacity: 0.15,
            weight: 2
          }).addTo(mapInstanceRef.current);
        }
      } else if (circleRef.current && mapInstanceRef.current) {
        mapInstanceRef.current.removeLayer(circleRef.current);
        circleRef.current = null;
      }
    }
  }, [coords, accuracy]);

  // 8. Place Search biased to Goa with 550ms debounce + Photon fallback
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
    }
    if (searchAbortRef.current) {
      searchAbortRef.current.abort();
    }

    if (!query.trim() || query.length < 2) {
      setSearchResults([]);
      setShowSearchResults(false);
      setIsSearching(false);
      return;
    }

    searchDebounceRef.current = setTimeout(async () => {
      const controller = new AbortController();
      searchAbortRef.current = controller;
      setIsSearching(true);

      const biasedQuery = query.toLowerCase().includes('goa') ? query : `${query}, Goa`;

      try {
        // Nominatim search biased to Goa bounding box
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(biasedQuery)}&countrycodes=in&viewbox=73.65,14.88,74.25,15.80&limit=6&addressdetails=1`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/json' }
          }
        );
        if (response.ok) {
          const results: SearchResult[] = await response.json();
          if (results.length > 0) {
            setSearchResults(results);
            setShowSearchResults(true);
            setIsSearching(false);
            return;
          }
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          setIsSearching(false);
          return;
        }
      }

      // Fallback: Photon search biased around Goa center (15.4909, 73.8278)
      try {
        const photonRes = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(biasedQuery)}&lat=15.4909&lon=73.8278&limit=6&lang=en`,
          { signal: controller.signal }
        );
        if (photonRes.ok) {
          const pJson = await photonRes.json();
          const mapped: SearchResult[] = (pJson?.features || []).map((f: any, idx: number) => {
            const props = f.properties || {};
            const label = [props.name, props.street, props.locality || props.city || props.county, props.state]
              .filter(Boolean)
              .join(', ');
            return {
              place_id: `photon-${idx}-${f.geometry?.coordinates?.[0]}`,
              display_name: label || query,
              lat: String(f.geometry?.coordinates?.[1] ?? 15.4909),
              lon: String(f.geometry?.coordinates?.[0] ?? 73.8278)
            };
          });
          setSearchResults(mapped);
          setShowSearchResults(mapped.length > 0);
        }
      } catch {
        // Ignore network/abort errors
      } finally {
        setIsSearching(false);
      }
    }, 550);
  };

  // 9. Select Place from Search Result Dropdown
  const handleSelectSearchResult = (result: SearchResult) => {
    const lat = parseFloat(result.lat);
    const lng = parseFloat(result.lon);
    if (!isNaN(lat) && !isNaN(lng)) {
      setCoords([lat, lng]);
      setAccuracy(null);
      setSearchQuery(result.display_name);
      setShowSearchResults(false);

      if (mapInstanceRef.current) {
        mapInstanceRef.current.flyTo([lat, lng], 16, {
          animate: true,
          duration: 1.0
        });
      }

      reverseGeocode(lat, lng);
    }
  };

  // 10. High-Accuracy GPS Location Detection (supports single pin + scheduled live frequency)
  const fetchCurrentGpsFix = useCallback(
    (isScheduledRefresh = false) => {
      if (!navigator.geolocation) {
        setStatusType('warning');
        setStatusMessage('⚠️ Geolocation is not supported by your browser.');
        return;
      }

      if (!isScheduledRefresh) {
        setLoadingGPS(true);
        setStatusType('info');
        setStatusMessage('🛰️ Detecting high-precision GPS satellite location...');
      }

      const onPositionSuccess = (pos: GeolocationPosition) => {
        const { latitude, longitude, accuracy: meterAccuracy } = pos.coords;
        const newCoords: [number, number] = [latitude, longitude];

        setCoords(newCoords);
        setAccuracy(meterAccuracy || 12);
        setLoadingGPS(false);

        if (mapInstanceRef.current && (!isScheduledRefresh || !lastGeocodedCoordsRef.current || distanceMeters(lastGeocodedCoordsRef.current, newCoords) > 30)) {
          mapInstanceRef.current.flyTo(newCoords, 17, {
            animate: true,
            duration: 1.0
          });
        }

        // Only reverse geocode on manual tap or when moved >25 meters to keep frequency clean
        const movedEnough =
          !lastGeocodedCoordsRef.current ||
          distanceMeters(lastGeocodedCoordsRef.current, newCoords) > 25;

        if (!isScheduledRefresh || movedEnough) {
          reverseGeocode(latitude, longitude);
        } else {
          setResolvedInfo(prev => ({
            ...prev,
            updatedAt: new Date().toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            })
          }));
        }
      };

      const onPositionError = (err: GeolocationPositionError, isRetry = false) => {
        if (!isRetry && (err.code === err.TIMEOUT || err.code === err.POSITION_UNAVAILABLE)) {
          if (!isScheduledRefresh) {
            setStatusType('info');
            setStatusMessage('Retrying with standard network GPS...');
          }
          navigator.geolocation.getCurrentPosition(
            onPositionSuccess,
            (retryErr) => onPositionError(retryErr, true),
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 15000 }
          );
          return;
        }

        const reason =
          err.code === 1
            ? 'Location permission denied. Tap any Goa hotspot or click on the map to pin your exact doorstep.'
            : err.code === 3
            ? 'GPS request timed out. Tap anywhere on the live map to pin your exact location.'
            : 'Could not obtain automatic GPS. Please tap your location on the map below.';

        setStatusType('warning');
        setStatusMessage(`⚠️ ${reason}`);
        setLoadingGPS(false);
        if (isScheduledRefresh) {
          setGpsFrequency(0);
        }
      };

      navigator.geolocation.getCurrentPosition(
        onPositionSuccess,
        (err) => onPositionError(err, false),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    },
    [reverseGeocode]
  );

  // Live GPS Auto-Refresh Frequency Timer (5s / 10s / 30s)
  useEffect(() => {
    if (gpsFrequency === 0) return;

    fetchCurrentGpsFix(false);
    const intervalId = setInterval(() => {
      fetchCurrentGpsFix(true);
    }, gpsFrequency * 1000);

    return () => clearInterval(intervalId);
  }, [gpsFrequency, fetchCurrentGpsFix]);

  // 11. Handle Goa Map Recenter
  const handleCityChange = (newCity: string) => {
    setCity('Goa');
    const target = CITY_COORDINATES[newCity] || CITY_COORDINATES['Goa'];
    if (target) {
      setCoords(target.coords);
      setAccuracy(null);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.flyTo(target.coords, target.zoom, { animate: true, duration: 1 });
      }
      reverseGeocode(target.coords[0], target.coords[1]);
    }
  };

  // 12. Quick Goa Hotspot jump with exact verified preset data
  const handleGoaHotspotJump = (hotspotName: string) => {
    const hotspot = GOA_HOTSPOTS[hotspotName];
    if (hotspot) {
      setCity('Goa');
      setCoords(hotspot.coords);
      setAccuracy(null);
      setLocality(hotspotName);
      setPincode(hotspot.pincode);
      setLandmark(hotspot.landmark);

      if (mapInstanceRef.current) {
        mapInstanceRef.current.flyTo(hotspot.coords, 16, { animate: true, duration: 1.0 });
      }
      reverseGeocode(hotspot.coords[0], hotspot.coords[1], {
        locality: hotspotName,
        pincode: hotspot.pincode,
        landmark: hotspot.landmark
      });
    }
  };

  return (
    <div className="bg-zinc-950 border border-gold/30 p-4 sm:p-6 rounded-3xl space-y-5 relative shadow-2xl">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/20 pb-4">
        <div className="space-y-1">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Building className="w-4 h-4 text-gold" />
            Goa Exact Location Map
          </h4>
          <p className="text-xs text-zinc-400">
            Select a Goa hotspot, search your resort/street, or use live GPS frequency to show your exact doorstep location.
          </p>
        </div>

        {/* GPS Auto-Fill Action Button */}
        <button
          type="button"
          onClick={() => fetchCurrentGpsFix(false)}
          disabled={loadingGPS || isReverseGeocoding}
          className="px-4 py-2.5 bg-gold hover:bg-gold-hover text-black active:scale-95 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold/20 disabled:opacity-60 shrink-0"
        >
          {loadingGPS || isReverseGeocoding ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-black" />
              <span>{loadingGPS ? 'Locating GPS...' : 'Syncing Exact Place...'}</span>
            </>
          ) : (
            <>
              <Navigation className="w-4 h-4 fill-black text-black" />
              <span>Use Current GPS Location</span>
            </>
          )}
        </button>
      </div>

      {/* Live GPS Update Frequency Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-900/70 border border-border/50 px-3.5 py-2.5 rounded-2xl text-xs">
        <div className="flex items-center gap-2 font-mono">
          <Radio className={`w-3.5 h-3.5 ${gpsFrequency > 0 ? 'text-emerald-400 animate-pulse' : 'text-gold'}`} />
          <span className="text-zinc-300 font-semibold">GPS Update Frequency:</span>
          {gpsFrequency > 0 && (
            <span className="text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
              LIVE · {gpsFrequency}s
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 font-mono">
          {([
            { val: 0, label: 'Manual Pin' },
            { val: 5, label: '5s' },
            { val: 10, label: '10s' },
            { val: 30, label: '30s' }
          ] as const).map((opt) => (
            <button
              key={opt.val}
              type="button"
              onClick={() => setGpsFrequency(opt.val)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
                gpsFrequency === opt.val
                  ? 'bg-emerald-500 text-black border-emerald-400 shadow-sm'
                  : 'bg-zinc-950 text-zinc-400 border-border/50 hover:text-white hover:border-gold/40'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Instant Search Bar on Map */}
      <div className="relative z-30">
        <div className="relative">
          <Search className="w-4 h-4 text-gold absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            onFocus={() => {
              if (searchResults.length > 0) setShowSearchResults(true);
            }}
            placeholder="Search Goa hotel, resort, beach, road (e.g. Panjim, Miramar, Dona Paula, Colva, Calangute)..."
            className="w-full bg-zinc-900/90 border border-gold/40 focus:border-gold rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none transition-all shadow-inner"
          />
          {searchQuery && !isSearching && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSearchResults([]);
                setShowSearchResults(false);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          {isSearching && (
            <Loader2 className="w-4 h-4 text-gold animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
          )}
        </div>

        {/* Search Results Autocomplete Dropdown */}
        {showSearchResults && searchResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-zinc-900 border border-gold/40 rounded-xl shadow-2xl overflow-hidden max-h-60 overflow-y-auto divide-y divide-zinc-800 z-50">
            {searchResults.map((item) => (
              <button
                key={item.place_id}
                type="button"
                onClick={() => handleSelectSearchResult(item)}
                className="w-full text-left px-4 py-3 hover:bg-zinc-800/80 flex items-start gap-2.5 transition-colors cursor-pointer group"
              >
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-xs text-zinc-200 leading-snug font-medium line-clamp-2">
                  {item.display_name}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Goa Hotspot Selector */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 font-mono">
          <span className="font-bold text-gold flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            Exact Goa Hotspots:
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 no-scrollbar">
          {Object.keys(GOA_HOTSPOTS).map((hName) => (
            <button
              key={hName}
              type="button"
              onClick={() => handleGoaHotspotJump(hName)}
              className={`px-2.5 py-1 text-xs rounded-lg font-mono transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                locality === hName
                  ? 'bg-gold text-black border-gold font-bold shadow-sm shadow-gold/20'
                  : 'bg-zinc-900/90 text-amber-300/90 hover:text-white hover:bg-gold/20 border border-gold/30 font-medium'
              }`}
            >
              {hName}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Live Map View Container */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 font-mono">
          <span className="flex items-center gap-1.5 text-zinc-300 font-semibold">
            <Crosshair className="w-3.5 h-3.5 text-gold" />
            Interactive Pinpoint Map (Tap or drag pin to exact spot)
          </span>
          {coords && (
            <span className="text-[11px] text-gold font-bold bg-gold/10 px-2 py-0.5 rounded border border-gold/30">
              GPS: {coords[0].toFixed(6)}, {coords[1].toFixed(6)}
              {accuracy ? ` (±${Math.round(accuracy)}m)` : ''}
            </span>
          )}
        </div>

        {/* Map Container */}
        <div className="relative rounded-2xl overflow-hidden border-2 border-gold/40 shadow-inner bg-zinc-950 h-72 sm:h-80 w-full z-10">
          <div ref={mapContainerRef} className="w-full h-full" />

          {/* Floating Controls on Map */}
          <div className="absolute top-3 right-3 z-[400] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setTileStyle(tileStyle === 'osm' ? 'voyager' : 'osm')}
              title="Toggle Map Style"
              className="bg-zinc-950/90 hover:bg-zinc-900 text-gold p-2 rounded-xl border border-gold/40 shadow-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
            >
              <Layers className="w-4 h-4" />
              <span className="text-[10px] font-mono hidden sm:inline">
                {tileStyle === 'osm' ? 'Standard Map' : 'Voyager Map'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (mapInstanceRef.current) {
                  mapInstanceRef.current.flyTo(coords, 16, { animate: true });
                }
              }}
              title="Recenter on Pin"
              className="bg-zinc-950/90 hover:bg-zinc-900 text-white p-2 rounded-xl border border-gold/40 shadow-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
            >
              <RotateCcw className="w-4 h-4 text-gold" />
              <span className="text-[10px] font-mono hidden sm:inline">Center Pin</span>
            </button>
          </div>

          {/* Recenter / GPS Floating Action inside Map */}
          <button
            type="button"
            onClick={() => fetchCurrentGpsFix(false)}
            title="Locate Live GPS"
            className="absolute bottom-3 right-3 z-[400] bg-gold hover:bg-gold-hover text-black px-3 py-2 rounded-xl border border-white/40 shadow-2xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold active:scale-95"
          >
            <Navigation className="w-4 h-4 fill-black" />
            <span>Locate Me</span>
          </button>

          {/* Live Status Overlay when Geocoding */}
          {isReverseGeocoding && (
            <div className="absolute top-3 left-3 z-[400] bg-zinc-950/90 border border-gold/40 text-gold text-xs px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-lg animate-pulse">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Resolving exact Goa address...</span>
            </div>
          )}
        </div>
      </div>

      {/* Exact Location Live Readout Card */}
      <div className="bg-zinc-900/80 border border-emerald-500/35 rounded-2xl p-3.5 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono font-bold text-[10px] uppercase">
              <MapPin className="w-3 h-3" />
              Exact Pinned Location ({resolvedInfo.region})
            </span>
            {resolvedInfo.pincode && (
              <span className="text-[11px] font-mono text-gold font-bold">
                PIN: {resolvedInfo.pincode}
              </span>
            )}
          </div>
          <span className="text-[10px] font-mono text-zinc-400">
            Updated: {resolvedInfo.updatedAt}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-white">{resolvedInfo.placeTitle}</p>
            <p className="text-[11px] text-zinc-400 font-mono">{resolvedInfo.areaLine}</p>
          </div>
          <a
            href={`https://www.google.com/maps?q=${coords[0].toFixed(6)},${coords[1].toFixed(6)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950 hover:bg-gold hover:text-black text-gold border border-gold/40 rounded-xl font-mono font-bold text-[11px] transition-all shrink-0 self-start sm:self-center"
          >
            <span>Verify Exact Pin</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Status Feedback Notice */}
      {statusMessage && (
        <div
          className={`text-xs p-3.5 rounded-xl border font-mono flex items-start gap-2.5 transition-all ${
            statusType === 'success'
              ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
              : statusType === 'warning'
              ? 'bg-amber-950/30 border-amber-500/40 text-amber-300'
              : 'bg-zinc-900/70 border-gold/30 text-zinc-200'
          }`}
        >
          {statusType === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <Sparkles className="w-4 h-4 text-gold shrink-0 mt-0.5" />
          )}
          <span className="leading-relaxed font-sans text-xs">{statusMessage}</span>
        </div>
      )}

      {/* Auto-filled Structured Address Fields */}
      <div className="space-y-4 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-wider text-gold font-bold flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gold" />
            Verified Doorstep Address Details
          </span>
          <span className="text-[11px] text-zinc-400 font-mono">Auto-populates from Live Map</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          {/* Flat/Room */}
          <div className="sm:col-span-3 space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block font-semibold">
              Flat / Room / Villa / Suite *
            </label>
            <input
              required
              type="text"
              value={flatNo}
              onChange={(e) => setFlatNo(e.target.value)}
              placeholder="e.g. Room 302 / Villa 4"
              className="w-full bg-zinc-900/80 border border-border/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold transition-all"
            />
          </div>

          {/* Building Name */}
          <div className="sm:col-span-5 space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block font-semibold">
              Building / Hotel / Resort / Society *
            </label>
            <input
              required
              type="text"
              value={buildingName}
              onChange={(e) => setBuildingName(e.target.value)}
              placeholder="e.g. Taj Exotica / Alila Diwa / ITC Grand"
              className="w-full bg-zinc-900/80 border border-border/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold transition-all"
            />
          </div>

          {/* Pincode */}
          <div className="sm:col-span-4 space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block font-semibold">
              Pincode / Zip Code *
            </label>
            <input
              required
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="e.g. 403708"
              className="w-full bg-zinc-900/80 border border-border/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold transition-all font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          {/* Landmark */}
          <div className="sm:col-span-4 space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block font-semibold">
              Nearby Landmark *
            </label>
            <input
              required
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="e.g. Near Colva Beach Road"
              className="w-full bg-zinc-900/80 border border-border/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold transition-all"
            />
          </div>

          {/* Locality */}
          <div className="sm:col-span-5 space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block font-semibold">
              Locality / Beach / Area *
            </label>
            <input
              required
              type="text"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              placeholder="e.g. Panjim, Miramar, Colva, Goa"
              className="w-full bg-zinc-900/80 border border-border/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold transition-all"
            />
          </div>

          {/* City / State Selector */}
          <div className="sm:col-span-3 space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block font-semibold">
              Service Location *
            </label>
            <select
              required
              value={city}
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full bg-zinc-900/80 border border-border/80 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold transition-all cursor-pointer appearance-none"
              style={{
                backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
                backgroundSize: '14px'
              }}
            >
              <option value="Goa">Goa (All Areas)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Discretion & Privacy Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-900/40 p-3.5 rounded-xl border border-border/20 text-xs text-zinc-400">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-gold shrink-0 mt-0.5" />
          <span>
            Pin coordinates are securely formatted into private Google Maps navigation links for the therapist and never shared or logged publicly.
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 text-gold font-mono text-[10px] uppercase font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>100% Private Doorstep Service</span>
        </div>
      </div>
    </div>
  );
}
