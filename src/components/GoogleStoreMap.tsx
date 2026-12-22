import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { STORE_INFO } from '../types';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface ResolvedPlace {
  lat: number;
  lng: number;
  formattedAddress: string;
}

function StoreMapContent({ quotaHit }: { quotaHit: boolean }) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [place, setPlace] = useState<ResolvedPlace | null>(null);
  const [lookupState, setLookupState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const fetchedQueryRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib || !map) return;
    const queryText = STORE_INFO.location;
    if (fetchedQueryRef.current === queryText) return;
    fetchedQueryRef.current = queryText;

    let cancelled = false;
    setLookupState('loading');

    placesLib.Place.searchByText({
      textQuery: queryText,
      fields: ['displayName', 'location', 'formattedAddress'],
    })
      .then((res: { places?: Array<{ location?: { lat: () => number; lng: () => number } | null; formattedAddress?: string | null }> }) => {
        if (cancelled) return;
        const first = res.places?.[0];
        if (first?.location) {
          const lat = first.location.lat();
          const lng = first.location.lng();
          const formattedAddress = first.formattedAddress || STORE_INFO.location;
          setPlace({ lat, lng, formattedAddress });
          map.setCenter({ lat, lng });
          map.setZoom(14);
          setLookupState('done');
        } else {
          setLookupState('error');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('OVER_QUERY_LIMIT')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupState('error');
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  if (
    quotaHit ||
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF5FF] to-[#E8FBF3] px-6 text-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-white text-[#0878E8] shadow-sm flex items-center justify-center">
          <MapPin className="w-6 h-6" />
        </div>
        <h3 className="font-display text-lg font-bold text-[#063B75]">
          {STORE_INFO.displayName}
        </h3>
        <p className="text-sm text-slate-600 max-w-xs">{STORE_INFO.location}</p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_INFO.location)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#063B75] transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: 30.0, lng: 70.0 }}
        defaultZoom={5}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        {place && (
          <>
            <AdvancedMarker
              ref={markerRef}
              position={{ lat: place.lat, lng: place.lng }}
              title={STORE_INFO.displayName}
              onClick={() => setInfoOpen(true)}
            >
              <Pin background="#0878E8" borderColor="#063B75" glyphColor="#FFFFFF" />
            </AdvancedMarker>
            {infoOpen && marker && (
              <InfoWindow anchor={marker} maxWidth={240} onCloseClick={() => setInfoOpen(false)}>
                <div className="p-1 text-[#172B4D]">
                  <p className="font-display font-bold text-sm text-[#063B75]">
                    {STORE_INFO.name}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">{place.formattedAddress}</p>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#0878E8]"
                  >
                    <Phone className="w-3 h-3" />
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </InfoWindow>
            )}
          </>
        )}
      </GoogleMap>

      {lookupState === 'loading' && (
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm text-xs font-medium text-[#063B75]">
          Locating Rohillan Wali Bypass...
        </div>
      )}
    </div>
  );
}

export function GoogleStoreMap({ quotaHit }: { quotaHit: boolean }) {
  if (!MAPS_API_KEY) {
    return (
      <div className="w-full h-[360px] lg:h-[420px] rounded-3xl overflow-hidden bg-gradient-to-br from-[#EAF5FF] to-white flex flex-col items-center justify-center px-6 text-center gap-3 shadow-md shadow-blue-900/8">
        <div className="w-12 h-12 rounded-2xl bg-white text-[#0878E8] shadow-sm flex items-center justify-center">
          <MapPin className="w-6 h-6" />
        </div>
        <h3 className="font-display text-lg font-bold text-[#063B75]">
          {STORE_INFO.displayName}
        </h3>
        <p className="text-sm text-slate-600">{STORE_INFO.location}</p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_INFO.location)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#063B75] to-[#0878E8] text-white text-sm font-semibold hover:opacity-95 transition-opacity"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full h-[360px] lg:h-[420px] rounded-3xl overflow-hidden shadow-lg shadow-blue-900/10 bg-[#EAF5FF]">
      <APIProvider
        apiKey={MAPS_API_KEY}
        libraries={['places', 'marker']}
        language="en"
        region="PK"
      >
        <StoreMapContent quotaHit={quotaHit} />
      </APIProvider>
    </div>
  );
}
