import { HttpErrorResponse } from '@angular/common/http';

export interface ApiError {
  status: number;
  message: string;
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof HttpErrorResponse) {
    const message =
      (error.error as { message?: string } | null)?.message ?? defaultMessage(error.status);
    return { status: error.status, message };
  }
  if (isApiError(error)) {
    return error;
  }
  return { status: 0, message: defaultMessage(0) };
}

function isApiError(error: unknown): error is ApiError {
  return typeof error === 'object' && error !== null && 'status' in error && 'message' in error;
}

function defaultMessage(status: number): string {
  if (status === 0) return 'Não foi possível conectar ao servidor.';
  if (status === 404) return 'Recurso não encontrado.';
  if (status >= 500) return 'Erro no servidor. Tente novamente mais tarde.';
  return 'Ocorreu um erro inesperado.';
}
