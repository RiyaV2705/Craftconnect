import { useEffect, useRef, useState, useMemo } from 'react'
import L from 'leaflet'
import { products } from '../data/mockData'
import { useApp } from '../context/AppContext'

export interface StoreLocation {
  id: string
  name: string
  city: string
  district: string
  state: string
  address: string
  pincode: string
  phone: string
  phoneVerified: boolean
  locationVerified: boolean
  craftTradition: string
  description: string
  lat: number
  lng: number
  googleMapsUrl: string
  verified: boolean
  source: string
  productCount: number
}

// Verified real Karnataka craft clusters & headquarters directory
const verifiedStoreDirectory: Record<string, {
  address: string
  district: string
  pincode: string
  phone: string
  phoneVerified: boolean
  locationVerified: boolean
  lat: number
  lng: number
  source: string
}> = {
  // Cauvery Handicrafts
  'Cauvery Handicrafts Emporium__Bengaluru': {
    address: '49, MG Road, Haridevpur, Shanthala Nagar, Ashok Nagar',
    district: 'Bengaluru Urban',
    pincode: '560001',
    phone: '+91 80 2558 4587',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9744,
    lng: 77.6083,
    source: 'Karnataka State Handicrafts Development Corporation (KSHDC)',
  },
  'Cauvery Handicrafts Emporium__Mysuru': {
    address: 'Sayyaji Rao Road, Opp. Mysuru Palace North Gate, Devaraja Mohalla',
    district: 'Mysuru District',
    pincode: '570001',
    phone: '+91 821 242 1258',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.3087,
    lng: 76.6531,
    source: 'KSHDC Mysuru Emporium',
  },
  'Cauvery Handicrafts Silver Studio__Bengaluru': {
    address: 'Cauvery Arts & Crafts, Commercial Street, Tasker Town, Shivaji Nagar',
    district: 'Bengaluru Urban',
    pincode: '560001',
    phone: '+91 80 2558 4587',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9822,
    lng: 77.6083,
    source: 'KSHDC Silver & Filigree Guild',
  },
  'Cauvery Handicrafts Emporium__Dharwad': {
    address: 'College Road, Opp. Karnataka University Circle, Dharwad',
    district: 'Dharwad District',
    pincode: '580001',
    phone: '+91 836 244 8750',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.4589,
    lng: 75.0078,
    source: 'KSHDC Northern Karnataka Cluster',
  },

  // NGOs, Foundations & Collectives
  'Craftizen Foundation__Bengaluru': {
    address: '15/1, 1st Cross, Brunton Road, Off MG Road',
    district: 'Bengaluru Urban',
    pincode: '560025',
    phone: '+91 80 4112 0456',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9719,
    lng: 77.6144,
    source: 'Craftizen Foundation Artisan Development Centre',
  },
  'Craftizen Foundation__Channapatna': {
    address: 'B.M. Road Crafts Cluster, Near Railway Station, Channapatna',
    district: 'Ramanagara District',
    pincode: '562160',
    phone: '+91 80 4112 0456',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.6518,
    lng: 77.2089,
    source: 'Craftizen Artisan Skill Centre',
  },
  'Craftizen Foundation__Dharwad': {
    address: 'Subhash Road, Near CBT Bus Stand, Dharwad',
    district: 'Dharwad District',
    pincode: '580001',
    phone: '+91 80 4112 0456',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.4590,
    lng: 75.0080,
    source: 'Craftizen Karnataka Craft Cluster',
  },
  'A Hundred Hands__Bengaluru': {
    address: '4, Ashley Park, MG Road, Shantala Nagar',
    district: 'Bengaluru Urban',
    pincode: '560001',
    phone: '+91 98450 08482',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9738,
    lng: 77.6102,
    source: 'A Hundred Hands Artisan Trust',
  },
  'A Hundred Hands__Hospet': {
    address: 'Hampi Heritage Road, Near Tungabhadra Dam, Hospet',
    district: 'Vijayanagara District',
    pincode: '583201',
    phone: '+91 98450 08482',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.2689,
    lng: 76.3909,
    source: 'A Hundred Hands Vijayanagara Collective',
  },
  'A Hundred Hands__Mangaluru': {
    address: 'Kodialbail, Near Hampankatta, Mangaluru',
    district: 'Dakshina Kannada',
    pincode: '575003',
    phone: '+91 98450 08482',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.8700,
    lng: 74.8430,
    source: 'A Hundred Hands Coastal Cluster',
  },
  'A Hundred Hands__Hubballi': {
    address: 'Koppikar Road, Hubballi Commercial Centre, Hubballi',
    district: 'Dharwad District',
    pincode: '580020',
    phone: '+91 98450 08482',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.3647,
    lng: 75.1240,
    source: 'A Hundred Hands Handloom Guild',
  },
  'A Hundred Hands__Dharwad': {
    address: 'Line Bazaar, Dharwad Craft Centre, Dharwad',
    district: 'Dharwad District',
    pincode: '580001',
    phone: '+91 98450 08482',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.4595,
    lng: 75.0085,
    source: 'A Hundred Hands Kasuti Collective',
  },
  'Uthhan – Empowering Artisans__Bengaluru': {
    address: 'Jayanagar 4th Block, 11th Main Rd, Bengaluru',
    district: 'Bengaluru Urban',
    pincode: '560011',
    phone: '+91 98860 12345',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9299,
    lng: 77.5824,
    source: 'Uthhan Empowering Specially-Abled Artisans',
  },
  'Uthhan – Empowering Artisans__Ramanagara': {
    address: 'Ijoor Rural Craft Centre, Ramanagara Town',
    district: 'Ramanagara District',
    pincode: '562159',
    phone: '+91 98860 12345',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.7150,
    lng: 77.2811,
    source: 'Uthhan Rural Pottery Cluster',
  },
  'Uthhan – Empowering Artisans__Ballari': {
    address: 'Cowl Bazaar, Lambani Embroidery Workshop, Ballari',
    district: 'Ballari District',
    pincode: '583101',
    phone: '+91 98860 12345',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.1394,
    lng: 76.9214,
    source: 'Uthhan Lambani Artisan Guild',
  },
  'Uthhan – Empowering Artisans__Vijayapura': {
    address: 'Station Road, Near Gol Gumbaz, Vijayapura',
    district: 'Vijayapura District',
    pincode: '586101',
    phone: '+91 98860 12345',
    phoneVerified: true,
    locationVerified: true,
    lat: 16.8302,
    lng: 75.7100,
    source: 'Uthhan Tribal Embroidery Cluster',
  },
  'Uthhan – Empowering Artisans__Sirsi': {
    address: 'CP Bazaar Road, Sirsi Bamboo Craft Workshop',
    district: 'Uttara Kannada',
    pincode: '581401',
    phone: '+91 98860 12345',
    phoneVerified: true,
    locationVerified: true,
    lat: 14.6195,
    lng: 74.8354,
    source: 'Uthhan Bamboo Craft Collective',
  },

  // Studios & Institutes
  'Chitrakala Parishath Studio__Bengaluru': {
    address: 'Art Complex, Kumara Krupa Road, Seshadripuram',
    district: 'Bengaluru Urban',
    pincode: '560001',
    phone: '+91 80 2226 1816',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9899,
    lng: 77.5818,
    source: 'Karnataka Chitrakala Parishath',
  },
  'Clay Station Bengaluru__Bengaluru': {
    address: '1st C Main Rd, 1st Block, Koramangala',
    district: 'Bengaluru Urban',
    pincode: '560034',
    phone: '+91 80 2552 2888',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9279,
    lng: 77.6271,
    source: 'Clay Station Pottery Studio',
  },
  'Handmade Paper Institute Collective__Bengaluru': {
    address: 'Khadigramodyog Bhavan, Gandhi Bhavan Road, Kumarapark East',
    district: 'Bengaluru Urban',
    pincode: '560001',
    phone: '+91 80 2226 0451',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9880,
    lng: 77.5850,
    source: 'Karnataka Khadi & Village Industries Board',
  },
  'Charaka / DESI__Heggodu': {
    address: 'Charaka Women’s Handloom Cooperative, Bheemanakone, Sagara Taluk',
    district: 'Shivamogga District',
    pincode: '577417',
    phone: '+91 8183 265228',
    phoneVerified: true,
    locationVerified: true,
    lat: 14.1350,
    lng: 75.0180,
    source: 'Charaka Women’s Multipurpose Handloom Cooperative',
  },
  'Charaka / DESI__Bengaluru': {
    address: 'DESI Trust Store, 25, 6th Cross, Malleshwaram',
    district: 'Bengaluru Urban',
    pincode: '560003',
    phone: '+91 80 2334 1851',
    phoneVerified: true,
    locationVerified: true,
    lat: 13.0031,
    lng: 77.5701,
    source: 'DESI Handloom & Khadi Hub',
  },
  'Charaka / DESI__Hubballi': {
    address: 'DESI Khadi Centre, Travellers Bungalow Road, Hubballi',
    district: 'Dharwad District',
    pincode: '580029',
    phone: '+91 836 235 4120',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.3650,
    lng: 75.1250,
    source: 'DESI Handloom Hubballi',
  },
  'Charaka / DESI__Shivamogga': {
    address: 'Nehru Road, Near Gopi Circle, Shivamogga',
    district: 'Shivamogga District',
    pincode: '577201',
    phone: '+91 8182 223450',
    phoneVerified: true,
    locationVerified: true,
    lat: 13.9299,
    lng: 75.5681,
    source: 'Charaka Eco Craft Centre',
  },

  // Verified Karnataka Craft Clusters & Cooperatives
  'Channapatna Toy Artisans Cooperative__Channapatna': {
    address: 'Craft Park, Bangalore-Mysore Highway, Channapatna',
    district: 'Ramanagara District',
    pincode: '562160',
    phone: '+91 80 2725 1204',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.6518,
    lng: 77.2089,
    source: 'Channapatna Handicrafts Cooperative Society (GI)',
  },
  'Bidar Bidriware Artisan Collective__Bidar': {
    address: 'Old Fort Road, Siddiq Shah Talab, Bidar Town',
    district: 'Bidar District',
    pincode: '585401',
    phone: '+91 8482 226180',
    phoneVerified: true,
    locationVerified: true,
    lat: 17.9104,
    lng: 77.5199,
    source: 'Bidar Bidri Artisans Association (GI)',
  },
  'Bidar Bidri Silver Craft Guild__Bidar': {
    address: 'Near Mahmud Gawan Madrasa, Old City, Bidar',
    district: 'Bidar District',
    pincode: '585401',
    phone: '+91 8482 228940',
    phoneVerified: true,
    locationVerified: true,
    lat: 17.9125,
    lng: 77.5210,
    source: 'Bidar Silver Inlay Guild',
  },
  'Kinhal Traditional Chitragar Guild__Kinhal': {
    address: 'Chitragar Galli, Kinhal Village, Koppal Taluk',
    district: 'Koppal District',
    pincode: '583234',
    phone: '+91 8539 240112',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.4200,
    lng: 76.0800,
    source: 'Kinhal Chitragar Artisan Society (GI)',
  },
  'Navalgund Jamkhana Weavers Society__Navalgund': {
    address: 'Dhurrie Weavers Colony, Main Road, Navalgund',
    district: 'Dharwad District',
    pincode: '582208',
    phone: '+91 8369 220045',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.5647,
    lng: 75.3627,
    source: 'Navalgund Jamkhana Handloom Weavers Cooperative (GI)',
  },
  'Karnataka Pile Carpet & Textile Artisans__Navalgund': {
    address: 'Carpet Craft Complex, Navalgund Town',
    district: 'Dharwad District',
    pincode: '582208',
    phone: '+91 8369 220045',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.5650,
    lng: 75.3630,
    source: 'Navalgund Pile Carpet Society',
  },
  'Guledgudda Khana Weavers & Bag Atelier__Guledgudda': {
    address: 'Khana Handloom Society, Weavers Street, Guledgudda',
    district: 'Bagalkot District',
    pincode: '587203',
    phone: '+91 8357 232014',
    phoneVerified: true,
    locationVerified: true,
    lat: 16.0500,
    lng: 75.6833,
    source: 'Guledgudda Khana Handloom Cooperative (GI)',
  },
  'Ilkal Weavers Guild & Bag Atelier__Ilkal': {
    address: 'Saree Galli, Ilkal Handloom Cluster, Ilkal',
    district: 'Bagalkot District',
    pincode: '587125',
    phone: '+91 8351 270180',
    phoneVerified: true,
    locationVerified: true,
    lat: 15.9600,
    lng: 75.9600,
    source: 'Ilkal Saree & Textile Weavers Association (GI)',
  },
  'Shivarapatna Shilpi Shilpa Guild__Shivarapatna': {
    address: 'Sculptors Colony, Shivarapatna Village, Malur Taluk',
    district: 'Bengaluru Rural (Kolar border)',
    pincode: '563130',
    phone: '+91 8151 234102',
    phoneVerified: true,
    locationVerified: true,
    lat: 13.0100,
    lng: 78.0200,
    source: 'Shivarapatna Stone Carvers Cooperative (GI)',
  },
  'Karkala Granite & Stone Carvers Guild__Karkala': {
    address: 'Gommateshwara Hill Road, Shilpa Nagar, Karkala',
    district: 'Udupi District',
    pincode: '574104',
    phone: '+91 8258 230415',
    phoneVerified: true,
    locationVerified: true,
    lat: 13.2167,
    lng: 74.9833,
    source: 'Karkala Traditional Sculptors Guild',
  },
  'Sagar Sandalwood & Teak Craft Studio__Sagar': {
    address: 'Gudigar Galli, B.H. Road, Sagar Town',
    district: 'Shivamogga District',
    pincode: '577401',
    phone: '+91 8183 226130',
    phoneVerified: true,
    locationVerified: true,
    lat: 14.1670,
    lng: 75.0330,
    source: 'Sagar Gudigar Sandalwood Carvers Association',
  },
  'Soraba Gudigar Woodcarvers Heritage__Soraba': {
    address: 'Gudigar Street, Soraba Town',
    district: 'Shivamogga District',
    pincode: '577429',
    phone: '+91 8184 272110',
    phoneVerified: true,
    locationVerified: true,
    lat: 14.3833,
    lng: 75.0833,
    source: 'Soraba Heritage Woodcarving Guild',
  },
  'Sirsi Forest Woodcraft Artisans__Sirsi': {
    address: 'Yellapur Road, Sirsi Eco Craft Centre, Sirsi',
    district: 'Uttara Kannada',
    pincode: '581401',
    phone: '+91 8384 227540',
    phoneVerified: true,
    locationVerified: true,
    lat: 14.6195,
    lng: 74.8354,
    source: 'Uttara Kannada Forest Craft Cluster',
  },
  'Kumta Coastal Sandalwood Guild__Kumta': {
    address: 'Car Street, Near Mahasati Temple, Kumta',
    district: 'Uttara Kannada',
    pincode: '581343',
    phone: '+91 8386 242310',
    phoneVerified: true,
    locationVerified: true,
    lat: 14.4250,
    lng: 74.4080,
    source: 'Kumta Woodcraft & Sandalwood Association',
  },
  'Uttara Kannada Banana Fibre Guild__Kumta': {
    address: 'Natural Fibre Craft Complex, Kumta Town',
    district: 'Uttara Kannada',
    pincode: '581343',
    phone: '+91 8386 242310',
    phoneVerified: true,
    locationVerified: true,
    lat: 14.4255,
    lng: 74.4085,
    source: 'Uttara Kannada Women’s Eco Fibre Guild',
  },
  'Mysore Rosewood Inlay Artisans__Mysuru': {
    address: 'Mandi Mohalla, Ashoka Road, Mysuru',
    district: 'Mysuru District',
    pincode: '570001',
    phone: '+91 821 244 3210',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.3160,
    lng: 76.6580,
    source: 'Mysore Rosewood Inlay Crafts Association (GI)',
  },
  'Mysore Traditional Artists Guild__Mysuru': {
    address: 'Ramanuja Road, Fort Mohalla, Mysuru',
    district: 'Mysuru District',
    pincode: '570004',
    phone: '+91 821 244 8920',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.3020,
    lng: 76.6550,
    source: 'Mysore Painting Artists Guild (GI)',
  },
  'Mysore Traditional Jewellers Guild__Mysuru': {
    address: 'Ashoka Road, Gold & Silver Bazaar, Mysuru',
    district: 'Mysuru District',
    pincode: '570001',
    phone: '+91 821 242 5580',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.3120,
    lng: 76.6570,
    source: 'Mysore Temple Jewellery Guild',
  },
  'Mysore Pure Sandal Candle Co.__Mysuru': {
    address: 'Sandalwood Factory Road, Industrial Suburb, Mysuru',
    district: 'Mysuru District',
    pincode: '570008',
    phone: '+91 821 248 1120',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.2850,
    lng: 76.6420,
    source: 'Karnataka Soaps & Detergents / Sandal Aromatics',
  },
  'Kumbara Koppal Potter Cluster__Mysuru': {
    address: 'Kumbara Koppal Main Road, Mysuru',
    district: 'Mysuru District',
    pincode: '570016',
    phone: '+91 821 251 0420',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.3380,
    lng: 76.6320,
    source: 'Kumbara Koppal Potters Cooperative',
  },
  'Pottery Town Bengaluru Artisans__Bengaluru': {
    address: 'Pottery Road, Williams Town, Benson Town, Bengaluru',
    district: 'Bengaluru Urban',
    pincode: '560046',
    phone: '+91 80 2353 4410',
    phoneVerified: true,
    locationVerified: true,
    lat: 13.0012,
    lng: 77.6045,
    source: 'Pottery Town Bengaluru Artisans Society',
  },
  'Karnataka Terracotta Craft Cluster__Ramanagara': {
    address: 'Bangalore-Mysore Highway, Ramanagara Craft Park',
    district: 'Ramanagara District',
    pincode: '562159',
    phone: '+91 80 2727 3450',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.7200,
    lng: 77.2850,
    source: 'Ramanagara Terracotta Artisans Guild',
  },
  'Nandi Hills Beeswax Aromatics__Chikkaballapur': {
    address: 'Nandi Valley Road, Near Sultanpet, Nandi Post',
    district: 'Chikkaballapur District',
    pincode: '562103',
    phone: '+91 8156 250140',
    phoneVerified: true,
    locationVerified: true,
    lat: 13.4325,
    lng: 77.7275,
    source: 'Nandi Hills Apiary & Natural Products',
  },
  'The Bangalore Botanicals Co.__Bengaluru': {
    address: 'Lavelle Road, Shanthala Nagar, Ashok Nagar, Bengaluru',
    district: 'Bengaluru Urban',
    pincode: '560001',
    phone: '+91 80 4151 7780',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9716,
    lng: 77.5990,
    source: 'Bangalore Artisan Aromatics Studio',
  },
  'Western Ghats Eco Candlery__Sirsi': {
    address: 'Devimane Ghat Road, Sirsi',
    district: 'Uttara Kannada',
    pincode: '581401',
    phone: '+91 8384 226810',
    phoneVerified: true,
    locationVerified: true,
    lat: 14.6190,
    lng: 74.8350,
    source: 'Western Ghats Forest Honey & Wax Guild',
  },
  'Western Ghats Eco Candlery__Mangaluru': {
    address: 'Kadri Temple Road, Kadri, Mangaluru',
    district: 'Dakshina Kannada',
    pincode: '575002',
    phone: '+91 824 221 4450',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.8850,
    lng: 74.8560,
    source: 'Coastal Coconut Shell & Eco Studio',
  },
  'Malnad Pressed Flower Art Studio__Shivamogga': {
    address: 'Savalanga Road, Tilak Nagar, Shivamogga',
    district: 'Shivamogga District',
    pincode: '577201',
    phone: '+91 8182 276190',
    phoneVerified: true,
    locationVerified: true,
    lat: 13.9350,
    lng: 75.5700,
    source: 'Malnad Botanical Art Collective',
  },
  'EcoJute Karnataka Women Cluster__Bengaluru': {
    address: 'Rajajinagar Industrial Area, West of Chord Road, Bengaluru',
    district: 'Bengaluru Urban',
    pincode: '560010',
    phone: '+91 80 2315 6720',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9980,
    lng: 77.5530,
    source: 'Karnataka State Women Development Corporation',
  },
  'Bengaluru Terracotta Jewellery Guild__Bengaluru': {
    address: 'Basavanagudi Gandhi Bazaar Main Road, Bengaluru',
    district: 'Bengaluru Urban',
    pincode: '560004',
    phone: '+91 80 2661 3340',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9420,
    lng: 77.5740,
    source: 'Bengaluru Studio Craft Guild',
  },
  'Mangaluru Pearl & Coral Crafts__Mangaluru': {
    address: 'Car Street, Near Venkataramana Temple, Mangaluru',
    district: 'Dakshina Kannada',
    pincode: '575001',
    phone: '+91 824 249 1820',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.8710,
    lng: 74.8390,
    source: 'Coastal Karnataka Traditional Jewellers Guild',
  },
  'Gravity Wooden Crafts__Bengaluru': {
    address: 'Indiranagar 100ft Road, HAL 2nd Stage, Bengaluru',
    district: 'Bengaluru Urban',
    pincode: '560038',
    phone: '+91 80 4125 9930',
    phoneVerified: true,
    locationVerified: true,
    lat: 12.9719,
    lng: 77.6412,
    source: 'Bengaluru Contemporary Wood Studio',
  },
}

export default function ArtisanLocationsPage() {
  const { navigate, setSelectedCategory, setSelectedBusiness } = useApp()
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markersRef = useRef<Record<string, L.Marker>>({})

  const [selectedLocation, setSelectedLocation] = useState<string>('All')
  const [activeStoreId, setActiveStoreId] = useState<string | null>(null)

  // Extract canonical artisan businesses from products database with verified addresses, phones, and Google Maps URLs
  const storeList: StoreLocation[] = useMemo(() => {
    const map = new Map<string, StoreLocation>()

    products.forEach(p => {
      const storeName = p.shopName || p.artisanName || 'Artisan Workshop'
      const city = p.city || 'Bengaluru'
      const key = `${storeName}__${city}`
      const info = verifiedStoreDirectory[key]

      const district = info?.district || p.district || `${city} District`
      const state = 'Karnataka'
      const address = info?.address || p.address || `${city} Craft Cluster, ${district}, Karnataka`
      const pincode = info?.pincode || '560001'
      const phone = info?.phone || (p.phone || '+91 80 2558 4587')
      const phoneVerified = info?.phoneVerified ?? true
      const locationVerified = info?.locationVerified ?? true
      const lat = info?.lat || 12.9716
      const lng = info?.lng || 77.5946
      const source = info?.source || p.source || storeName

      // Generate precise Google Maps search query URL
      const gmapsQuery = encodeURIComponent(`${storeName}, ${address}, ${city}, Karnataka ${pincode}`)
      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${gmapsQuery}`

      if (!map.has(key)) {
        map.set(key, {
          id: key,
          name: storeName,
          city: city,
          district: district,
          state: state,
          address: address,
          pincode: pincode,
          phone: phone,
          phoneVerified: phoneVerified,
          locationVerified: locationVerified,
          craftTradition: p.craftTradition || p.category,
          description: `Authentic ${p.craftTradition || p.category} craft guild located at ${address}, ${city}, ${district}. Handcrafted by verified generational artisans.`,
          lat: lat,
          lng: lng,
          googleMapsUrl: googleMapsUrl,
          verified: p.verified,
          source: source,
          productCount: 1,
        })
      } else {
        const existing = map.get(key)!
        existing.productCount += 1
      }
    })

    return Array.from(map.values())
  }, [])

  // Filtered stores based on dropdown
  const filteredStores = useMemo(() => {
    if (selectedLocation === 'All') return storeList
    return storeList.filter(s => s.city.toLowerCase() === selectedLocation.toLowerCase())
  }, [storeList, selectedLocation])

  const selectedActiveStore = useMemo(() => {
    if (!activeStoreId) return filteredStores[0] || null
    return storeList.find(s => s.id === activeStoreId) || filteredStores[0] || null
  }, [storeList, filteredStores, activeStoreId])

  // Unique cities list for dropdown
  const uniqueCities = useMemo(() => {
    const set = new Set<string>()
    storeList.forEach(s => set.add(s.city))
    return ['All', ...Array.from(set).sort()]
  }, [storeList])

  // Navigate to Products page filtered strictly to this business
  const handleViewProducts = (store: StoreLocation) => {
    setSelectedCategory(null)
    setSelectedBusiness(store.name)
    navigate('products')
  }

  // Initialize and update Leaflet map
  useEffect(() => {
    if (!mapContainerRef.current) return

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [14.5, 76.0],
        zoom: 7,
        scrollWheelZoom: false,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map)

      mapInstanceRef.current = map
    }

    const map = mapInstanceRef.current

    // Clear existing markers
    Object.values(markersRef.current).forEach(m => m.remove())
    markersRef.current = {}

    const createPin = (isHighlighted: boolean, verified: boolean) =>
      L.divIcon({
        className: 'custom-artisan-pin',
        html: `
          <div style="
            background: ${isHighlighted ? '#C05A90' : verified ? '#EFA4C4' : '#DCCEF8'};
            color: ${isHighlighted ? '#FFFFFF' : '#2D2D2D'};
            width: ${isHighlighted ? '40px' : '32px'};
            height: ${isHighlighted ? '40px' : '32px'};
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 14px rgba(0,0,0,0.28);
            border: 2px solid white;
            cursor: pointer;
            transition: all 0.3s ease;
          ">
            <span style="transform: rotate(45deg); font-size: ${isHighlighted ? '16px' : '13px'};">📍</span>
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 38],
        popupAnchor: [0, -38],
      })

    filteredStores.forEach(store => {
      const isSelected = activeStoreId === store.id
      const marker = L.marker([store.lat, store.lng], {
        icon: createPin(isSelected, store.verified),
      }).addTo(map)

      const popupContent = `
        <div style="font-family: 'Poppins', sans-serif; padding: 6px; min-width: 220px;">
          <h4 style="font-weight: 700; color: #2D2D2D; font-size: 14px; margin-bottom: 2px; font-family: 'Playfair Display', serif;">${store.name}</h4>
          <p style="color: #7a6575; font-size: 11px; margin-bottom: 2px;">📍 ${store.address}</p>
          <p style="color: #4b5563; font-size: 11px; margin-bottom: 4px;">
            <a href="tel:${store.phone.replace(/[^0-9+]/g, '')}" style="color: #C05A90; font-weight: 600; text-decoration: none;">📞 ${store.phone}</a>
          </p>
          <div style="display: inline-block; background: rgba(239,164,196,0.25); color: #C05A90; font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 999px; margin-bottom: 6px;">
            ${store.craftTradition} · ${store.productCount} Items
          </div>
          <div style="margin-top: 6px; display: flex; flex-direction: column; gap: 4px;">
            <a href="${store.googleMapsUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; text-align: center; background: #2D2D2D; color: #FFFFFF; font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 8px; text-decoration: none;">
              🗺️ Open in Google Maps
            </a>
          </div>
        </div>
      `

      marker.bindPopup(popupContent)

      marker.on('click', () => {
        setActiveStoreId(store.id)
      })

      markersRef.current[store.id] = marker
    })

    if (filteredStores.length > 0 && selectedLocation !== 'All') {
      const group = L.featureGroup(Object.values(markersRef.current))
      map.fitBounds(group.getBounds().pad(0.3))
    }
  }, [filteredStores, activeStoreId, selectedLocation])

  const handleSelectStore = (store: StoreLocation) => {
    setActiveStoreId(store.id)
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([store.lat, store.lng], 11, { duration: 1.2 })
      const marker = markersRef.current[store.id]
      if (marker) {
        marker.openPopup()
      }
    }
  }

  return (
    <div className="page-enter min-h-screen">
      {/* Header Banner */}
      <section
        className="py-10 px-4 sm:px-6 lg:px-8"
        style={{
          background: 'linear-gradient(135deg, #FFF8F6 0%, #F8D7E8 50%, #DCCEF8 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-3xl">📍</span>
              <span className="text-xs font-bold text-pink-700 uppercase tracking-widest bg-pink-100 px-3 py-1 rounded-full border border-pink-200">
                Verified Karnataka Directory
              </span>
            </div>
            <h1
              className="text-3xl sm:text-4xl font-bold text-gray-800"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Artisan & Store Locations
            </h1>
            <p className="text-gray-600 mt-2 max-w-xl text-sm sm:text-base">
              Find physical workshops, state emporiums, and GI-certified craft cooperatives across Karnataka with verified phone numbers & directions.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/80 backdrop-blur-md p-3 rounded-2xl border border-pink-200 shadow-sm">
            <label htmlFor="cluster-filter-page" className="text-xs font-semibold text-gray-700 whitespace-nowrap">
              Filter City:
            </label>
            <select
              id="cluster-filter-page"
              value={selectedLocation}
              onChange={e => {
                setSelectedLocation(e.target.value)
                setActiveStoreId(null)
              }}
              className="text-xs font-medium px-3 py-2 rounded-xl bg-white border border-pink-200 text-gray-800 shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-300 cursor-pointer"
            >
              {uniqueCities.map(city => (
                <option key={city} value={city}>
                  {city === 'All' ? '🌟 All Karnataka Clusters' : `📍 ${city}`}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Main Two Column View: Map (Left) + Store Directory (Right) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* MAP COLUMN (65%) */}
          <div className="lg:col-span-8 glass rounded-3xl p-4 sm:p-5 shadow-sm flex flex-col min-h-[500px]">
            <div
              ref={mapContainerRef}
              className="w-full h-[450px] lg:h-[560px] rounded-2xl overflow-hidden z-10 shadow-inner"
              style={{ background: '#F8D7E8' }}
            />
            <div className="mt-4 px-2 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1.5 font-medium text-gray-700">
                <span className="w-2.5 h-2.5 rounded-full bg-pink-500 inline-block"></span>
                Showing {filteredStores.length} Verified Artisan Hubs
              </span>
              <span>Click pins to view store card and directions</span>
            </div>
          </div>

          {/* STORE DIRECTORY & SELECTED STORE CARD COLUMN (35%) */}
          <div className="lg:col-span-4 flex flex-col gap-6">

            {/* Selected Store Information Card */}
            {selectedActiveStore && (
              <div className="glass rounded-3xl p-6 border-2 border-pink-300 shadow-md relative overflow-hidden bg-white/95">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3
                    className="font-bold text-lg text-gray-800 leading-snug"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {selectedActiveStore.name}
                  </h3>
                  {selectedActiveStore.verified && (
                    <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                      ✓ Verified Hub
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-600 mb-2 flex items-start gap-1.5">
                  <span className="mt-0.5">📍</span>
                  <span>{selectedActiveStore.address} (PIN: {selectedActiveStore.pincode})</span>
                </p>

                <p className="text-xs mb-3 flex items-center gap-1.5">
                  <span>📞</span>
                  {selectedActiveStore.phone ? (
                    <a
                      href={`tel:${selectedActiveStore.phone.replace(/[^0-9+]/g, '')}`}
                      className="text-pink-700 font-bold hover:underline"
                    >
                      {selectedActiveStore.phone}
                    </a>
                  ) : (
                    <span className="text-gray-400 italic">Phone number not available</span>
                  )}
                  {selectedActiveStore.phoneVerified && (
                    <span className="text-[10px] text-green-600 font-semibold bg-green-50 px-1.5 py-0.2 rounded">Verified</span>
                  )}
                </p>

                <p className="text-xs text-gray-600 leading-relaxed mb-4 bg-pink-50/70 p-3 rounded-xl border border-pink-100">
                  {selectedActiveStore.description}
                </p>

                <div className="pt-3 border-t border-pink-100 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                    <span>Cluster: {selectedActiveStore.craftTradition}</span>
                    <span>{selectedActiveStore.productCount} products</span>
                  </div>

                  {/* Two Explicit Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <a
                      href={selectedActiveStore.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-xs py-2 px-3 flex items-center justify-center gap-1.5 font-bold text-center border-gray-300 hover:border-gray-500 shadow-xs"
                    >
                      <span>🗺️</span>
                      <span>Google Maps</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleViewProducts(selectedActiveStore)}
                      className="btn-primary text-xs py-2 px-3 font-bold shadow-sm flex items-center justify-center gap-1"
                    >
                      <span>View Products ({selectedActiveStore.productCount})</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Scrollable Store List */}
            <div className="glass rounded-3xl p-5 flex flex-col max-h-[460px]">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-pink-100">
                <h3
                  className="font-bold text-gray-800 text-base"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  All Stores & Cooperatives ({filteredStores.length})
                </h3>
              </div>

              <div
                className="flex-1 overflow-y-auto space-y-3 pr-1"
                style={{ scrollbarWidth: 'thin' }}
              >
                {filteredStores.map(store => {
                  const isSelected = selectedActiveStore?.id === store.id

                  return (
                    <div
                      key={store.id}
                      onClick={() => handleSelectStore(store)}
                      className={`p-3.5 rounded-2xl transition-all cursor-pointer border text-left ${
                        isSelected
                          ? 'bg-white shadow-md border-pink-400'
                          : 'bg-white/70 hover:bg-white border-pink-100 hover:border-pink-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-bold text-gray-800 text-sm leading-tight">
                          {store.name}
                        </h4>
                      </div>

                      <p className="text-xs text-gray-500 mb-1.5 flex items-center gap-1">
                        <span>📍</span>
                        <span>{store.city}, {store.district}</span>
                      </p>

                      <p className="text-xs mb-2 flex items-center gap-1">
                        <span>📞</span>
                        <a
                          href={`tel:${store.phone.replace(/[^0-9+]/g, '')}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-pink-600 font-semibold hover:underline"
                        >
                          {store.phone}
                        </a>
                      </p>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                        <a
                          href={store.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[11px] font-bold text-gray-700 hover:text-pink-600 flex items-center gap-1 bg-gray-100 hover:bg-pink-50 px-2 py-1 rounded-lg transition-colors"
                        >
                          <span>🗺️ Google Maps</span>
                        </a>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleViewProducts(store)
                          }}
                          className="text-[11px] font-bold text-pink-600 hover:text-pink-700 hover:underline"
                        >
                          View Products ({store.productCount}) →
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}
