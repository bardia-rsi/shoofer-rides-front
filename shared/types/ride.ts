export type ServiceType = "standard" | "comfort" | "van";

export type PaymentMethod = "cash" | "card";

export type RideStatus =
  | "requested"
  | "accepted"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface Ride {
  id: string;
  pickup: string;
  dropoff: string;
  serviceType: ServiceType;
  paymentMethod: PaymentMethod;
  status: RideStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRidePayload {
  pickup: string;
  dropoff: string;
  serviceType: ServiceType;
  paymentMethod: PaymentMethod;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;
