import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

export const getPlayers = () => api.get('/players/')
export const getPlayer = (id) => api.get(`/players/${id}`)
export const updatePlayer = (id, data) => api.put(`/players/${id}`, data)

export const getEvents = () => api.get('/events/')
export const getEvent = (id) => api.get(`/events/${id}`)

export const getLeaderboard = () => api.get('/leaderboard/')
export const addScore = (data) => api.post('/leaderboard/scores', data)

export const getRules = () => api.get('/rules/')

export const createRegistration = (data) => api.post('/registrations/', data)

export default api
