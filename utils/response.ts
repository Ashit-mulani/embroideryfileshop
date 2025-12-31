type SuccessResponse<T = any> = {
  success: true;
  data: T | null;
  message: string;
};

type ErrorResponse = {
  success: false;
  message: string;
};

type refreshResponse<T = any> = {
  rt?: string;
  at: string;
  data: T | null;
  success: true;
  message: string;
};

type StatusCode = number;

export function successRes<T = any>(
  data: T | null,
  message: string = "Success",
  status: StatusCode = 200
) {
  const response: SuccessResponse<T> = {
    success: true,
    data,
    message,
  };

  return Response.json(response, { status });
}

export function errorRes(
  message: string = "Something went wrong",
  status: StatusCode = 400
) {
  const response: ErrorResponse = {
    success: false,
    message,
  };

  return Response.json(response, { status });
}

export function refreshRes<T = any>(
  rt: string,
  at: string,
  data: T | null,
  message: string,
  status: StatusCode = 400
) {
  const response: refreshResponse = {
    at,
    data,
    rt,
    message,
    success: true,
  };

  return Response.json(response, { status });
}
