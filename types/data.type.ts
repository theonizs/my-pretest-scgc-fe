export interface DataPoint {
  time: number;
  temp: number;
}

export interface GoApiResponse {
  status: number;
  message: string;
  data: {
    data: DataPoint[];
    prediction: number | null;
  };
}
