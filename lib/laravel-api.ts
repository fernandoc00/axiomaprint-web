import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"

const LARAVEL_API_URL = process.env.LARAVEL_API_URL || 'http://localhost:8000'
const LARAVEL_API_KEY = process.env.LARAVEL_API_KEY
const LARAVEL_API_SECRET = process.env.LARAVEL_API_SECRET

export interface LaravelUser {
  id: number
  name: string
  email: string
  company_id: number
  role: string
  created_at: string
  updated_at: string
}

export interface LaravelCompany {
  id: number
  name: string
  slug: string
  tax_number: string
  address: string
  city: string
  postal_code: string
  country: string
  phone: string
  email: string
  created_at: string
  updated_at: string
}

export interface LaravelInvoice {
  id: number
  number: string
  client_id: number
  client_name: string
  date: string
  due_date: string
  total: number
  status: string
  created_at: string
  updated_at: string
}

export interface LaravelDashboardStats {
  invoices: {
    total: number
    current_month: number
    pending: number
    overdue: number
  }
  quotes: {
    total: number
    pending: number
    approved: number
    rejected: number
  }
  clients: {
    total: number
    active: number
    new_this_month: number
  }
  revenue: {
    current_month: number
    previous_month: number
    year_to_date: number
    pending_payments: number
  }
}

class LaravelAPIClient {
  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      throw new Error("No authenticated session")
    }

    const url = `${LARAVEL_API_URL}/api${endpoint}`

    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-API-Key': LARAVEL_API_KEY || '',
      'X-API-Secret': LARAVEL_API_SECRET || '',
      'X-Tenant-ID': session.user.tenantId || '',
      'X-User-Email': session.user.email || '',
      ...options.headers,
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }))
      throw new Error(error.message || `API Error: ${response.status}`)
    }

    return response.json()
  }

  // Dashboard
  async getDashboardStats(): Promise<LaravelDashboardStats> {
    return this.makeRequest<LaravelDashboardStats>('/dashboard/stats')
  }

  async getRecentActivity(limit: number = 10) {
    return this.makeRequest(`/dashboard/activity?limit=${limit}`)
  }

  // Company
  async getCompany(): Promise<LaravelCompany> {
    return this.makeRequest<LaravelCompany>('/company')
  }

  async updateCompany(data: Partial<LaravelCompany>): Promise<LaravelCompany> {
    return this.makeRequest<LaravelCompany>('/company', {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  // Invoices
  async getInvoices(params?: {
    page?: number
    limit?: number
    search?: string
    status?: string
  }) {
    const queryParams = new URLSearchParams(params as any).toString()
    return this.makeRequest(`/invoices?${queryParams}`)
  }

  async getInvoice(id: number): Promise<LaravelInvoice> {
    return this.makeRequest<LaravelInvoice>(`/invoices/${id}`)
  }

  async createInvoice(data: any): Promise<LaravelInvoice> {
    return this.makeRequest<LaravelInvoice>('/invoices', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateInvoice(id: number, data: any): Promise<LaravelInvoice> {
    return this.makeRequest<LaravelInvoice>(`/invoices/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteInvoice(id: number): Promise<void> {
    return this.makeRequest<void>(`/invoices/${id}`, {
      method: 'DELETE',
    })
  }

  async downloadInvoicePDF(id: number): Promise<Blob> {
    const response = await fetch(`${LARAVEL_API_URL}/api/invoices/${id}/pdf`, {
      headers: {
        'X-API-Key': LARAVEL_API_KEY || '',
        'X-API-Secret': LARAVEL_API_SECRET || '',
      },
    })

    if (!response.ok) {
      throw new Error('Failed to download PDF')
    }

    return response.blob()
  }

  // Quotes
  async getQuotes(params?: {
    page?: number
    limit?: number
    search?: string
    status?: string
  }) {
    const queryParams = new URLSearchParams(params as any).toString()
    return this.makeRequest(`/quotes?${queryParams}`)
  }

  async getQuote(id: number) {
    return this.makeRequest(`/quotes/${id}`)
  }

  async createQuote(data: any) {
    return this.makeRequest('/quotes', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateQuote(id: number, data: any) {
    return this.makeRequest(`/quotes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async convertQuoteToInvoice(id: number): Promise<LaravelInvoice> {
    return this.makeRequest<LaravelInvoice>(`/quotes/${id}/convert`, {
      method: 'POST',
    })
  }

  // Clients
  async getClients(params?: {
    page?: number
    limit?: number
    search?: string
  }) {
    const queryParams = new URLSearchParams(params as any).toString()
    return this.makeRequest(`/clients?${queryParams}`)
  }

  async getClient(id: number) {
    return this.makeRequest(`/clients/${id}`)
  }

  async createClient(data: any) {
    return this.makeRequest('/clients', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateClient(id: number, data: any) {
    return this.makeRequest(`/clients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteClient(id: number): Promise<void> {
    return this.makeRequest<void>(`/clients/${id}`, {
      method: 'DELETE',
    })
  }

  // Products
  async getProducts(params?: {
    page?: number
    limit?: number
    search?: string
    category?: string
  }) {
    const queryParams = new URLSearchParams(params as any).toString()
    return this.makeRequest(`/products?${queryParams}`)
  }

  async getProduct(id: number) {
    return this.makeRequest(`/products/${id}`)
  }

  async createProduct(data: any) {
    return this.makeRequest('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateProduct(id: number, data: any) {
    return this.makeRequest(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteProduct(id: number): Promise<void> {
    return this.makeRequest<void>(`/products/${id}`, {
      method: 'DELETE',
    })
  }

  // User
  async getCurrentUser(): Promise<LaravelUser> {
    return this.makeRequest<LaravelUser>('/user')
  }

  async updateProfile(data: Partial<LaravelUser>): Promise<LaravelUser> {
    return this.makeRequest<LaravelUser>('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async changePassword(oldPassword: string, newPassword: string): Promise<void> {
    return this.makeRequest<void>('/user/password', {
      method: 'PUT',
      body: JSON.stringify({
        old_password: oldPassword,
        new_password: newPassword,
        new_password_confirmation: newPassword,
      }),
    })
  }

  // Notifications
  async getNotifications(unreadOnly: boolean = false) {
    return this.makeRequest(`/notifications${unreadOnly ? '?unread=1' : ''}`)
  }

  async markNotificationAsRead(id: string): Promise<void> {
    return this.makeRequest<void>(`/notifications/${id}/read`, {
      method: 'PUT',
    })
  }

  async markAllNotificationsAsRead(): Promise<void> {
    return this.makeRequest<void>('/notifications/read-all', {
      method: 'PUT',
    })
  }
}

export const laravelAPI = new LaravelAPIClient()