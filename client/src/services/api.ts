/**
 * Comprehensive API service for Financial Data Marketplace
 * Connects frontend to all backend FastAPI endpoints
 */

// Dynamic base URL configuration based on environment
const getBaseURL = (): string => {
  // Check if we're in development mode
  const isDevelopment = import.meta.env.DEV || import.meta.env.MODE === 'development';
  
  if (isDevelopment) {
    return 'http://localhost:8000/api';
  } else {
    return '/api';
  }
};

// API Configuration from environment variables
const config = {
  apiUrl: import.meta.env.VITE_API_URL || getBaseURL(),
  apiKey: import.meta.env.VITE_API_KEY, // Optional API key for authentication
};

// ========================================
// TypeScript Interfaces (matching backend Pydantic models)
// ========================================

export interface Dataset {
  id: string;
  title: string;
  description: string;
  category: string;
  type: string;
  provider: string;
  size: string;
  format: string;
  last_updated: string;
  access_type: string;
  tags: string[];
  sample_data: any[];
  columns: string[];
  row_count?: number;
  file_size?: string;
  schema?: any;
  metadata: Record<string, any>;
  consumerPersona?: ('DATA_CITIZEN' | 'DATA_SPECIALIST')[];
  curatedProducts?: {
    genies?: Array<{
      title: string;
      description: string;
      url: string;
      image: string;
    }>;
    dashboards?: Array<{
      title: string;
      description: string;
      url: string;
      image: string;
    }>;
    apps?: Array<{
      title: string;
      description: string;
      url: string;
      image: string;
    }>;
    dataset?: string;
    agents?: Array<{
      title: string;
      description: string;
      url: string;
      image: string;
    }>;
  };
}

export interface DatasetPreview {
  dataset_id: string;
  sample_data: any[];
  columns: string[];
  total_rows?: number;
  preview_rows: number;
  schema?: any;
  last_updated: string;
  data_source: string;
}

export interface DatasetStats {
  total_datasets: number;
  categories: Array<{ name: string; count: number }>;
  providers: Array<{ name: string; count: number }>;
  data_formats: Array<{ name: string; count: number }>;
  access_types: Array<{ name: string; count: number }>;
  total_size_gb?: number;
  last_updated: string;
}

export interface DatasetListResponse {
  data: Dataset[];
  total: number;
  page: number;
  limit: number;
  filters: Record<string, any>;
}

export interface ReasoningStep {
  type: 'thinking' | 'query' | 'sub_question' | 'report';
  title: string;
  content: string;
  status: 'pending' | 'running' | 'completed';
  query?: string;
  statement_id?: string;
}

export interface DatasetSearchResponse {
  data: Dataset[];
  total: number;
  query: string;
  filters: Record<string, any>;
  search_mode?: 'classic' | 'semantic';
  generated_sql?: string;
  // Deep Research fields
  report_summary?: string;
  reasoning_steps?: ReasoningStep[];
  is_final?: boolean;
}

export interface QueryResult {
  data: any[];
  columns: string[];
  error?: string;
}

export interface CurrentUserResponse {
  id: string;
  userName: string;
  displayName: string;
  givenName: string;
  familyName: string;
  email: string;
  active: boolean;
  groups: string[];
  roles: string[];
}

export interface AccessCheckResponse {
  hasAccess: boolean;
  dpIdentifier: string;
}

export interface BulkAccessCheckResponse {
  permissions: Record<string, boolean>;
}

export interface SubscriptionResponse {
  success: boolean;
  message: string;
  alreadySubscribed: boolean;
}

export interface MySubscriptionsResponse {
  subscriptions: string[];
  count: number;
  userEmail: string;
}

export interface HealthResponse {
  status: string;
  timestamp: string;
  version: string;
  environment: string;
  uptime_seconds: number;
  database: {
    connected: boolean;
    error?: string;
    fallback_mode?: boolean;
    last_check: string;
  };
  system: {
    python_version: string;
    platform: string;
    memory_usage: string;
    cpu_usage: string;
  };
}

export interface DatabaseTestResponse {
  connected: boolean;
  database_type: string;
  connection_time_ms: number;
  timestamp: string;
  tables: string[];
  error?: string;
}

export interface WorkspaceConfigResponse {
  workspace_url: string | null;
  environment: string;
  available: boolean;
}

// ========================================
// API Service Class
// ========================================

class ApiService {
  // Private method to make HTTP requests with proper headers
  private async makeRequest(endpoint: string, options: RequestInit = {}): Promise<Response> {
    const url = `${config.apiUrl}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    // Add API key if configured
    if (config.apiKey) {
      headers['Authorization'] = `Bearer ${config.apiKey}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    return response;
  }

  private async handleResponse<T>(response: Response, fallbackData?: T): Promise<T> {
    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      throw new Error(`API error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    return data as T;
  }

  // ========================================
  // Health & System Endpoints
  // ========================================

  async getHealth(): Promise<HealthResponse> {
    try {
      const response = await this.makeRequest('/health');
      return await this.handleResponse<HealthResponse>(response);
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  }

  async testConnection(): Promise<{ success: boolean; error?: string }> {
    try {
      const health = await this.getHealth();
      return { 
        success: health.status === 'healthy',
        error: health.database.error 
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Connection test failed' 
      };
    }
  }

  async testDatabase(): Promise<DatabaseTestResponse> {
    try {
      const response = await this.makeRequest('/database/test');
      return await this.handleResponse<DatabaseTestResponse>(response);
    } catch (error) {
      console.error('Database test failed:', error);
      throw error;
    }
  }

  // ========================================
  // Configuration Endpoints
  // ========================================

  async getWorkspaceConfig(): Promise<WorkspaceConfigResponse> {
    try {
      const response = await this.makeRequest('/config/workspace');
      return await this.handleResponse<WorkspaceConfigResponse>(response);
    } catch (error) {
      console.error('Failed to fetch workspace config:', error);
      throw error;
    }
  }

  async getWorkspaceUrl(): Promise<string | null> {
    try {
      const response = await this.makeRequest('/config/workspace/url');
      const data = await this.handleResponse<{ workspace_url: string }>(response);
      return data.workspace_url;
    } catch (error) {
      console.error('Failed to fetch workspace URL:', error);
      return null;
    }
  }

  // ========================================
  // DataProduct Endpoints
  // ========================================

  async getDatasets(options: {
    page?: number;
    limit?: number;
    category?: string;
    type?: string;
  } = {}): Promise<DatasetListResponse> {
    try {
      const params = new URLSearchParams();
      if (options.page) params.append('page', options.page.toString());
      if (options.limit) params.append('limit', options.limit.toString());
      if (options.category) params.append('category', options.category);
      if (options.type) params.append('type', options.type);

      const queryString = params.toString();
      const endpoint = queryString ? `/dataproducts?${queryString}` : '/dataproducts';
      
      const response = await this.makeRequest(endpoint);
      return await this.handleResponse<DatasetListResponse>(response);
    } catch (error) {
      console.error('Failed to fetch dataproducts:', error);
      throw error;
    }
  }

  async getDataset(id: string): Promise<Dataset> {
    try {
      const response = await this.makeRequest(`/dataproducts/${id}`);
      return await this.handleResponse<Dataset>(response);
    } catch (error) {
      console.error(`Failed to fetch dataproduct ${id}:`, error);
      throw error;
    }
  }

  async getDatasetPreview(id: string, limit: number = 15): Promise<DatasetPreview> {
    try {
      const response = await this.makeRequest(`/dataproducts/${id}/preview?limit=${limit}`);
      return await this.handleResponse<DatasetPreview>(response);
    } catch (error) {
      console.error(`Failed to fetch dataproduct preview ${id}:`, error);
      throw error;
    }
  }

  async searchDatasets(options: {
    query: string;
    category?: string;
    type?: string;
    mode?: 'classic' | 'semantic';
  }): Promise<DatasetSearchResponse> {
    try {
      const params = new URLSearchParams();
      params.append('q', options.query);
      if (options.category) params.append('category', options.category);
      if (options.type) params.append('type', options.type);
      if (options.mode) params.append('mode', options.mode);

      const response = await this.makeRequest(`/dataproducts/search?${params.toString()}`);
      return await this.handleResponse<DatasetSearchResponse>(response);
    } catch (error) {
      console.error('Failed to search dataproducts:', error);
      throw error;
    }
  }

  async getDatasetStats(): Promise<DatasetStats> {
    try {
      const response = await this.makeRequest('/dataproducts/stats');
      return await this.handleResponse<DatasetStats>(response);
    } catch (error: unknown) {
      console.error('Failed to fetch dataproduct stats:', error);
      throw error;
    }
  }

  async refreshDatasetCache(): Promise<{ status: string; message: string; timestamp: string }> {
    try {
      const response = await this.makeRequest('/dataproducts/refresh', { method: 'POST' });
      return await this.handleResponse(response);
    } catch (error) {
      console.error('Failed to refresh dataproduct cache:', error);
      throw error;
    }
  }

  // ========================================
  // Query Execution
  // ========================================

  async executeQuery(sql: string): Promise<QueryResult> {
    try {
      const response = await this.makeRequest('/execute-query', {
        method: 'POST',
        body: JSON.stringify({ sql }),
      });
      
      return await this.handleResponse<QueryResult>(response);
    } catch (error) {
      console.error('Failed to execute query:', error);
      // Return fallback data for compatibility
      return {
        ...this.getFallbackSampleData(),
        error: `Query execution failed: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  // ========================================
  // Utility Methods
  // ========================================

  getFallbackSampleData(): QueryResult {
    const facilitys = ['JFK', 'LAX', 'LHR', 'DXB', 'SYD', 'CDG', 'FRA', 'NRT', 'SIN', 'AMS'];
    const utilitys = ['Delta', 'United', 'American', 'Emirates', 'Qantas', 'Air France', 'Lufthansa', 'ANA', 'Singapore Utilitys', 'KLM'];
    
    const fallbackData = Array.from({ length: 10 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - index);
      
      return {
        date: date.toISOString().split('T')[0],
        facility: facilitys[index % facilitys.length],
        utility: utilitys[index % utilitys.length],
        consumers: Math.floor(Math.random() * 2000) + 1000,
        load_factor: Math.round((Math.random() * 25 + 75) * 10) / 10
      };
    });

    return {
      data: fallbackData,
      columns: ['date', 'facility', 'utility', 'consumers', 'load_factor']
    };
  }

  isConfigured(): boolean {
    return !!config.apiUrl;
  }

  debugConfig(): void {
    console.log('API Configuration:', {
      apiUrl: config.apiUrl,
      apiKey: config.apiKey ? `${config.apiKey.substring(0, 10)}...` : 'Not set',
      isConfigured: this.isConfigured()
    });
  }

  // ========================================
  // Mock Data Conversion Methods
  // ========================================
  // User API
  // ========================================

  async getCurrentUser(): Promise<CurrentUserResponse> {
    const response = await this.makeRequest('/user/me');
    if (!response.ok) {
      throw new Error(`Failed to fetch user info: ${response.status}`);
    }
    return response.json();
  }

  // ========================================
  // ACL (Access Control) API
  // ========================================

  async checkAccess(dpIdentifier: string): Promise<AccessCheckResponse> {
    const response = await this.makeRequest(`/acl/check/${encodeURIComponent(dpIdentifier)}`);
    if (!response.ok) {
      throw new Error(`Failed to check access: ${response.status}`);
    }
    return response.json();
  }

  async checkAccessBulk(dpIdentifiers: string[]): Promise<BulkAccessCheckResponse> {
    const response = await this.makeRequest('/acl/check/bulk', {
      method: 'POST',
      body: JSON.stringify(dpIdentifiers)
    });
    if (!response.ok) {
      throw new Error(`Failed to check bulk access: ${response.status}`);
    }
    return response.json();
  }

  async subscribe(dpIdentifier: string, dpId: string): Promise<SubscriptionResponse> {
    const response = await this.makeRequest('/acl/subscribe', {
      method: 'POST',
      body: JSON.stringify({ dpIdentifier, dpId })
    });
    if (!response.ok) {
      throw new Error(`Failed to subscribe: ${response.status}`);
    }
    return response.json();
  }

  async unsubscribe(dpIdentifier: string, dpId: string): Promise<SubscriptionResponse> {
    const response = await this.makeRequest('/acl/unsubscribe', {
      method: 'POST',
      body: JSON.stringify({ dpIdentifier, dpId })
    });
    if (!response.ok) {
      throw new Error(`Failed to unsubscribe: ${response.status}`);
    }
    return response.json();
  }

  async getMySubscriptions(): Promise<MySubscriptionsResponse> {
    const response = await this.makeRequest('/acl/my-subscriptions');
    if (!response.ok) {
      throw new Error(`Failed to get subscriptions: ${response.status}`);
    }
    return response.json();
  }

  // (For converting from mock data to backend format)
  // ========================================

  convertMockDatasetToBackendFormat(mockDataProduct: any): Dataset {
    return {
      id: mockDataProduct.id,
      title: mockDataProduct.title,
      description: mockDataProduct.description,
      category: mockDataProduct.category,
      type: 'table',
      provider: mockDataProduct.provider.name,
      size: 'N/A',
      format: 'DELTA SHARING',
      last_updated: mockDataProduct.lastUpdated,
      access_type: 'public',
      tags: mockDataProduct.tags,
      sample_data: [],
      columns: [],
      row_count: mockDataProduct.downloadCount,
      file_size: 'N/A',
      schema: null,
      metadata: {
        rating: mockDataProduct.rating,
        ratingsCount: mockDataProduct.ratingsCount,
        downloadCount: mockDataProduct.downloadCount,
        qualityScore: mockDataProduct.qualityScore,
        trending: mockDataProduct.trending,
        dpIdentifier: mockDataProduct.dpIdentifier,
        valueProposition: mockDataProduct.valueProposition,
        previewImage: mockDataProduct.previewImage,
        frequency: mockDataProduct.frequency,
        sampleAvailable: mockDataProduct.sampleAvailable
      }
    };
  }
}

// ========================================
// Export singleton instance
// ========================================

export const apiService = new ApiService();

export default apiService;
