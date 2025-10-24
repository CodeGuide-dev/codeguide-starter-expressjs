import { eq, and, or, ilike, desc, asc } from 'drizzle-orm';
import { db } from '@/models/db';
import { users } from '@/models/schema';
import type { User, NewUser } from '@/models/schema';

interface UserFilters {
  search?: string;
  role?: string;
  status?: string;
}

interface Pagination {
  page: number;
  limit: number;
}

interface Sorting {
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

interface PaginatedUsers {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const userService = {
  async getAllUsers(
    filters: UserFilters = {},
    pagination: Pagination,
    sorting: Sorting
  ): Promise<PaginatedUsers> {
    const { search, role, status } = filters;
    const { page, limit } = pagination;
    const { sortBy, sortOrder } = sorting;

    // Build the where clause
    const conditions = [];

    if (search) {
      conditions.push(
        or(
          ilike(users.name, `%${search}%`),
          ilike(users.email, `%${search}%`)
        )
      );
    }

    if (role) {
      conditions.push(eq(users.role, role as any));
    }

    if (status) {
      conditions.push(eq(users.status, status as any));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Get total count
    const totalResult = await db
      .select({ count: users.id })
      .from(users)
      .where(whereClause);

    const total = totalResult.length;

    // Get the users
    const orderFunction = sortOrder === 'asc' ? asc : desc;
    const orderByColumn = (users as any)[sortBy] || users.createdAt;

    const userList = await db
      .select()
      .from(users)
      .where(whereClause)
      .orderBy(orderFunction(orderByColumn))
      .limit(limit)
      .offset((page - 1) * limit);

    return {
      users: userList,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  async getUserById(id: number): Promise<User | null> {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    return result[0] || null;
  },

  async getUserByEmail(email: string): Promise<User | null> {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    return result[0] || null;
  },

  async createUser(userData: NewUser): Promise<User> {
    const result = await db
      .insert(users)
      .values(userData)
      .returning();

    return result[0];
  },

  async updateUser(id: number, userData: Partial<NewUser>): Promise<User | null> {
    const result = await db
      .update(users)
      .set({ ...userData, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();

    return result[0] || null;
  },

  async deleteUser(id: number): Promise<boolean> {
    const result = await db
      .delete(users)
      .where(eq(users.id, id))
      .returning({ id: users.id });

    return result.length > 0;
  },

  async updateUserStatus(id: number, status: 'active' | 'inactive' | 'suspended'): Promise<User | null> {
    const result = await db
      .update(users)
      .set({ status, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();

    return result[0] || null;
  },

  async updateUserRole(id: number, role: 'user' | 'admin'): Promise<User | null> {
    const result = await db
      .update(users)
      .set({ role, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();

    return result[0] || null;
  },
};