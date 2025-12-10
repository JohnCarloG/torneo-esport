import axios from 'axios';
import authService from './authService'; // Import authService

const apiClient = axios.create({
  baseURL: 'http://localhost:3001', // The port your backend is running on
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Add JWT token to headers
apiClient.interceptors.request.use(
  (config) => {
    const token = authService.getAuthToken();
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle errors globally
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      authService.logout(); // Auto logout on 401
      // The App.js's ProtectedRoute or other components observing authService.getCurrentUser()
      // should handle the redirection to login page based on the cleared token.
      console.error('Unauthorized access - automatically logged out.');
    }
    return Promise.reject(error);
  }
);

// --- Games API ---
export const getGames = () => {
  return apiClient.get('/games');
};

export const createGame = (gameData) => {
  return apiClient.post('/games', gameData);
};

export const updateGame = (id, gameData) => {
  return apiClient.put(`/games/${id}`, gameData);
};

export const deleteGame = (id) => {
  return apiClient.delete(`/games/${id}`);
};

// --- Matches API ---
export const getMatches = (gameId = null, round = null) => {
  let url = '/matches';
  const params = new URLSearchParams();
  if (gameId) {
    params.append('gameId', gameId);
  }
  if (round) {
    params.append('round', round);
  }
  if (params.toString()) {
    url += `?${params.toString()}`;
  }
  return apiClient.get(url);
};

export const createMatch = (matchData) => {
  return apiClient.post('/matches', matchData);
};

export const updateMatch = (id, matchData) => {
  return apiClient.put(`/matches/${id}`, matchData);
};

export const deleteMatch = (id) => {
  return apiClient.delete(`/matches/${id}`);
};

// --- Teams API ---
export const getTeams = () => {
  return apiClient.get('/teams');
};

export const createTeam = (teamData) => {
  return apiClient.post('/teams', teamData);
};

export const updateTeam = (id, teamData) => {
  return apiClient.put(`/teams/${id}`, teamData);
};

export const deleteTeam = (id) => {
  return apiClient.delete(`/teams/${id}`);
};

// --- Students API ---
export const getStudents = () => {
  return apiClient.get('/students');
};

export const createStudent = (studentData) => {
  return apiClient.post('/students', studentData);
};

export const updateStudent = (id, studentData) => {
  return apiClient.put(`/students/${id}`, studentData);
};

export const deleteStudent = (id) => {
  return apiClient.delete(`/students/${id}`);
};

// --- Teachers API ---
export const getTeachers = () => {
  return apiClient.get('/teachers');
};

export const createTeacher = (teacherData) => {
  return apiClient.post('/teachers', teacherData);
};

export const updateTeacher = (id, teacherData) => {
  return apiClient.put(`/teachers/${id}`, teacherData);
};

export const deleteTeacher = (id) => {
  return apiClient.delete(`/teachers/${id}`);
};

// --- Bracket API ---
export const getBracketByGameId = (gameId) => {
  return apiClient.get(`/bracket/${gameId}`);
};
