export type LakeData = {
  id: number
  name: string
  lat: number
  lng: number
  status: 'lake' | 'river'
}

export const lakes: LakeData[] = [
  { id: 1, name: "Balkhash", lat: 46.5, lng: 73.2, status: 'lake' },
  { id: 2, name: "Zaysan", lat: 48.0, lng: 84.9, status: 'lake' },
  { id: 3, name: "Ishim River", lat: 54.9, lng: 69.2, status: 'river' }
]
