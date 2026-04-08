// Crear un log de orden usando LOGS_ORDER_POST (payload correcto)
export async function createOrderLog({ idOrder, stepId, accepted = true, details, performedBy }) {
  const response = await axios.post(LOGS_ORDER_POST, {
    idOrder,
    stepId,
    accepted,
    details,
    performedBy
  });
  return response.data;
}
// Obtener logs de una orden por idOrder
export async function fetchOrderLogs(orderId) {
  if (!orderId) return [];
  const url = `${LOGS_ORDER}/${orderId}`;
  const response = await axios.get(url);
  return response.data;
}

import axios from 'axios';
export const YEARS_API_URL = 'https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/all-vehicles-model/records?select=year&group_by=year&limit=50';
export const MAKES_API_URL = 'https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/all-vehicles-model/records?select=make&where=year%3Ddate%272022%27&group_by=make&limit=50';
export const MODELS_API_URL = 'https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/all-vehicles-model/records?select=model&where=year%3Ddate%272022%27%20and%20make%3D%22BMW%22&limit=50';
export const ORDER_CREATE = 'http://localhost:8080/api/v1/vehicles'
export const VEHICLE_CREATE = 'http://localhost:8080/api/v1/vehicles'
export const GET_ORDERS = 'http://localhost:8080/api/v1/repair-orders';
export const GET_ORDER_ID = 'http://localhost:8080/api/v1/repair-orders/code/:id';
export const LOGS_ORDER = 'http://localhost:8080/api/v1/repair-logs/order';
export const LOGS_ORDER_POST = 'http://localhost:8080/api/v1/repair-logs';
export const GET_USER = 'http://localhost:8080/api/v1/users'


// Create a new vehicle using VEHICLE_CREATE endpoint
export async function createVehicle({ vin, brand, model, year, licensePlate, owner, createdBy }) {
  const response = await axios.post(VEHICLE_CREATE, {
    vin,
    brand,
    model,
    year,
    licensePlate,
    owner,
    createdBy
  });
  return response.data;
}

// Fetch a single order by order code
export async function fetchOrderById(orderCode) {
  if (!orderCode) return null;
  const url = GET_ORDER_ID.replace(':id', encodeURIComponent(orderCode));
  const response = await axios.get(url);
  let user = (await axios.get(`${GET_USER}/${response.data.creatorId}`)).data;
  response.data.creator = user.name;
  return response.data;
}

export async function fetchYears() {
  const { data } = await axios.get(YEARS_API_URL);
  let years = [];
  if (Array.isArray(data.results)) {
    years = data.results.map(r => r.year);
  } else if (Array.isArray(data.records)) {
    years = data.records.map(r => r.year);
  }
  years = years.filter(Boolean).map(y => parseInt(y, 10)).filter(y => !isNaN(y));
  years = Array.from(new Set(years)).sort((a, b) => b - a);
  return years;
}

export async function fetchMakes(year) {
  const url = MAKES_API_URL.replace('2022', year);
  const { data } = await axios.get(url);
  let makes = [];
  if (Array.isArray(data.results)) {
    makes = data.results.map(r => r.make);
  } else if (Array.isArray(data.records)) {
    makes = data.records.map(r => r.make);
  }
  makes = makes.filter(Boolean);
  makes = Array.from(new Set(makes)).sort((a, b) => a.localeCompare(b));
  return makes;
}

export async function fetchAllOrders() {
  const response = await axios.get(GET_ORDERS);
  let data = await Promise.all(response.data.map(async order => {
    let user = (await axios.get(`${GET_USER}/${order.creatorId}`)).data;
    order.creator = user.name;
    return order;
  }));
  return data;
}



export async function fetchModels(year, brand) {
  const encodedBrand = encodeURIComponent(brand);
  const url = MODELS_API_URL.replace('2022', year).replace('BMW', encodedBrand);
  const { data } = await axios.get(url);
  let models = [];
  if (Array.isArray(data.results)) {
    models = data.results.map(r => r.model);
  } else if (Array.isArray(data.records)) {
    models = data.records.map(r => r.model);
  }
  models = models.filter(Boolean);
  models = Array.from(new Set(models)).sort((a, b) => a.localeCompare(b));
  return models;
}

// Create a new vehicle using ORDER_CREATE endpoint
export async function createVehicleWithOrder({ vin, brand, model, year, licensePlate, owner, createdBy }) {
  const response = await axios.post(ORDER_CREATE, {
    vin,
    brand,
    model,
    year,
    licensePlate,
    owner,
    createdBy
  });
  return response.data;
}