import type {
  ApiErrorResponse,
  ApiSuccessResponse,
  CreateRidePayload,
  PaymentMethod,
  Ride,
  RideStatus,
  ServiceType,
} from "@/shared/types/ride";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

function getApiBaseUrl(): string {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }
  return API_BASE_URL;
}

export class ApiRequestError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: Record<string, string[]>;

  constructor(
    message: string,
    status: number,
    code: string,
    details?: Record<string, string[]>
  ) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function parseErrorResponse(response: Response): Promise<ApiRequestError> {
  try {
    const json = (await response.json()) as ApiErrorResponse;
    if (json && !json.success && json.error) {
      return new ApiRequestError(
        json.error.message,
        response.status,
        json.error.code,
        json.error.details
      );
    }
  } catch {
    // Fallback when body is not JSON
  }

  return new ApiRequestError(
    "خطا در برقراری ارتباط با سرور. لطفاً دوباره تلاش کنید.",
    response.status,
    "NETWORK_ERROR"
  );
}

export interface ListRidesParams {
  page?: number;
  limit?: number;
  status?: RideStatus;
  serviceType?: ServiceType;
}

export type { PaymentMethod, ServiceType, RideStatus };

export async function createRideRequest(
  payload: CreateRidePayload,
  idempotencyKey: string
): Promise<ApiSuccessResponse<Ride>> {
  const response = await fetch(`${getApiBaseUrl()}/rides`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  return (await response.json()) as ApiSuccessResponse<Ride>;
}

export async function listRides(
  params: ListRidesParams = {}
): Promise<ApiSuccessResponse<Ride[]>> {
  const search = new URLSearchParams();

  if (params.page) search.set("page", String(params.page));
  if (params.limit) search.set("limit", String(params.limit));
  if (params.status) search.set("status", params.status);
  if (params.serviceType) search.set("serviceType", params.serviceType);

  const query = search.toString();
  const response = await fetch(`${getApiBaseUrl()}/rides${query ? `?${query}` : ""}`);

  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  return (await response.json()) as ApiSuccessResponse<Ride[]>;
}

export async function getRideById(id: string): Promise<ApiSuccessResponse<Ride>> {
  const response = await fetch(`${getApiBaseUrl()}/rides/${encodeURIComponent(id)}`);

  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  return (await response.json()) as ApiSuccessResponse<Ride>;
}
