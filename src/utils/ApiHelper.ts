// AI assisted development
import { APIRequestContext, APIResponse } from '@playwright/test';
import { TestConfig } from '../config/test-config';
import { Logger } from './Logger';

/**
 * ApiHelper - Helper for making API calls within tests
 * Use for: test data setup, cleanup, backend verification
 */
export class ApiHelper {
  private request: APIRequestContext;
  private baseUrl: string;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.baseUrl = TestConfig.apiBaseUrl;
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string, headers?: Record<string, string>): Promise<{ response: APIResponse; data: T }> {
    Logger.debug(`GET ${endpoint}`);
    const response = await this.request.get(`${this.baseUrl}${endpoint}`, {
      headers: { ...this.defaultHeaders(), ...headers },
    });
    const data = await response.json();
    Logger.debug(`Response: ${response.status()}`);
    return { response, data };
  }

  /**
   * POST request
   */
  async post<T>(endpoint: string, body: unknown, headers?: Record<string, string>): Promise<{ response: APIResponse; data: T }> {
    Logger.debug(`POST ${endpoint}`, body);
    const response = await this.request.post(`${this.baseUrl}${endpoint}`, {
      headers: { ...this.defaultHeaders(), ...headers },
      data: body,
    });
    const data = await response.json();
    Logger.debug(`Response: ${response.status()}`);
    return { response, data };
  }

  /**
   * PUT request
   */
  async put<T>(endpoint: string, body: unknown, headers?: Record<string, string>): Promise<{ response: APIResponse; data: T }> {
    Logger.debug(`PUT ${endpoint}`, body);
    const response = await this.request.put(`${this.baseUrl}${endpoint}`, {
      headers: { ...this.defaultHeaders(), ...headers },
      data: body,
    });
    const data = await response.json();
    Logger.debug(`Response: ${response.status()}`);
    return { response, data };
  }

  /**
   * PATCH request
   */
  async patch<T>(endpoint: string, body: unknown, headers?: Record<string, string>): Promise<{ response: APIResponse; data: T }> {
    Logger.debug(`PATCH ${endpoint}`, body);
    const response = await this.request.patch(`${this.baseUrl}${endpoint}`, {
      headers: { ...this.defaultHeaders(), ...headers },
      data: body,
    });
    const data = await response.json();
    Logger.debug(`Response: ${response.status()}`);
    return { response, data };
  }

  /**
   * DELETE request
   */
  async delete(endpoint: string, headers?: Record<string, string>): Promise<APIResponse> {
    Logger.debug(`DELETE ${endpoint}`);
    const response = await this.request.delete(`${this.baseUrl}${endpoint}`, {
      headers: { ...this.defaultHeaders(), ...headers },
    });
    Logger.debug(`Response: ${response.status()}`);
    return response;
  }

  /**
   * Default headers for API requests
   */
  private defaultHeaders(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
  }

  /**
   * Set authorization token
   */
  setAuthToken(token: string): Record<string, string> {
    return {
      Authorization: `Bearer ${token}`,
    };
  }
}
