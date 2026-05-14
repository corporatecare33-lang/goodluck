export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      authors: {
        Row: {
          bio: string | null
          created_at: string
          id: string
          name_bn: string
        }
        Insert: {
          bio?: string | null
          created_at?: string
          id?: string
          name_bn: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          id?: string
          name_bn?: string
        }
        Relationships: []
      }
      books: {
        Row: {
          author_id: string | null
          category_id: string | null
          cover_url: string | null
          created_at: string
          description_md: string | null
          highlights: string[] | null
          id: string
          is_bestseller: boolean
          is_new: boolean
          isbn: string | null
          original_price: number
          page_count: number | null
          pdf_file_path: string | null
          publisher_id: string | null
          rating: number
          review_count: number
          sale_price: number
          sample_pdf_url: string | null
          slug: string
          stock: number
          subtitle_bn: string | null
          title_bn: string
          type: Database["public"]["Enums"]["book_type"]
        }
        Insert: {
          author_id?: string | null
          category_id?: string | null
          cover_url?: string | null
          created_at?: string
          description_md?: string | null
          highlights?: string[] | null
          id?: string
          is_bestseller?: boolean
          is_new?: boolean
          isbn?: string | null
          original_price: number
          page_count?: number | null
          pdf_file_path?: string | null
          publisher_id?: string | null
          rating?: number
          review_count?: number
          sale_price: number
          sample_pdf_url?: string | null
          slug: string
          stock?: number
          subtitle_bn?: string | null
          title_bn: string
          type?: Database["public"]["Enums"]["book_type"]
        }
        Update: {
          author_id?: string | null
          category_id?: string | null
          cover_url?: string | null
          created_at?: string
          description_md?: string | null
          highlights?: string[] | null
          id?: string
          is_bestseller?: boolean
          is_new?: boolean
          isbn?: string | null
          original_price?: number
          page_count?: number | null
          pdf_file_path?: string | null
          publisher_id?: string | null
          rating?: number
          review_count?: number
          sale_price?: number
          sample_pdf_url?: string | null
          slug?: string
          stock?: number
          subtitle_bn?: string | null
          title_bn?: string
          type?: Database["public"]["Enums"]["book_type"]
        }
        Relationships: [
          {
            foreignKeyName: "books_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "authors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "books_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "books_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "publishers"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          id: string
          name_bn: string
          parent_id: string | null
          slug: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          id?: string
          name_bn: string
          parent_id?: string | null
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          name_bn?: string
          parent_id?: string | null
          slug?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          book_id: string
          id: string
          order_id: string
          qty: number
          title_bn: string
          unit_price: number
        }
        Insert: {
          book_id: string
          id?: string
          order_id: string
          qty: number
          title_bn: string
          unit_price: number
        }
        Update: {
          book_id?: string
          id?: string
          order_id?: string
          qty?: number
          title_bn?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string
          area: string
          coupon_code: string | null
          created_at: string
          customer_name: string
          delivery_charge: number
          id: string
          order_no: string
          payment_method: string
          phone: string
          status: string
          subtotal: number
          total: number
        }
        Insert: {
          address: string
          area: string
          coupon_code?: string | null
          created_at?: string
          customer_name: string
          delivery_charge: number
          id?: string
          order_no?: string
          payment_method: string
          phone: string
          status?: string
          subtotal: number
          total: number
        }
        Update: {
          address?: string
          area?: string
          coupon_code?: string | null
          created_at?: string
          customer_name?: string
          delivery_charge?: number
          id?: string
          order_no?: string
          payment_method?: string
          phone?: string
          status?: string
          subtotal?: number
          total?: number
        }
        Relationships: []
      }
      publishers: {
        Row: {
          created_at: string
          id: string
          name_bn: string
        }
        Insert: {
          created_at?: string
          id?: string
          name_bn: string
        }
        Update: {
          created_at?: string
          id?: string
          name_bn?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_order: {
        Args: {
          p_address: string
          p_area: string
          p_coupon_code: string
          p_customer_name: string
          p_delivery_charge: number
          p_items: Json
          p_payment_method: string
          p_phone: string
          p_subtotal: number
          p_total: number
        }
        Returns: {
          id: string
          order_no: string
        }[]
      }
    }
    Enums: {
      book_type: "print" | "pdf"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      book_type: ["print", "pdf"],
    },
  },
} as const
