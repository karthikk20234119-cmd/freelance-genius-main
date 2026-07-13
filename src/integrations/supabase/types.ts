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
      analytics_events: {
        Row: {
          id: string
          occurred_at: string
          payload: Json | null
          type: string
          user_id: string
        }
        Insert: {
          id?: string
          occurred_at?: string
          payload?: Json | null
          type: string
          user_id: string
        }
        Update: {
          id?: string
          occurred_at?: string
          payload?: Json | null
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      applications: {
        Row: {
          created_at: string
          id: string
          job_id: string
          notes: string | null
          outcome: string | null
          proposal_id: string | null
          response_at: string | null
          submitted_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          job_id: string
          notes?: string | null
          outcome?: string | null
          proposal_id?: string | null
          response_at?: string | null
          submitted_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          job_id?: string
          notes?: string | null
          outcome?: string | null
          proposal_id?: string | null
          response_at?: string | null
          submitted_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      approvals: {
        Row: {
          created_at: string
          decided_at: string | null
          decision: Database["public"]["Enums"]["approval_decision"]
          id: string
          proposal_id: string
          telegram_message_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          decided_at?: string | null
          decision?: Database["public"]["Enums"]["approval_decision"]
          id?: string
          proposal_id: string
          telegram_message_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decision?: Database["public"]["Enums"]["approval_decision"]
          id?: string
          proposal_id?: string
          telegram_message_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "approvals_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          company: string | null
          created_at: string
          email: string | null
          id: string
          lifetime_value: number | null
          name: string
          notes: string | null
          phone: string | null
          source: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          company?: string | null
          created_at?: string
          email?: string | null
          id?: string
          lifetime_value?: number | null
          name: string
          notes?: string | null
          phone?: string | null
          source?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string | null
          id?: string
          lifetime_value?: number | null
          name?: string
          notes?: string | null
          phone?: string | null
          source?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      followups: {
        Row: {
          channel: string
          client_id: string | null
          created_at: string
          due_at: string
          id: string
          notes: string | null
          status: string
          user_id: string
        }
        Insert: {
          channel?: string
          client_id?: string | null
          created_at?: string
          due_at: string
          id?: string
          notes?: string | null
          status?: string
          user_id: string
        }
        Update: {
          channel?: string
          client_id?: string | null
          created_at?: string
          due_at?: string
          id?: string
          notes?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "followups_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          budget_max: number | null
          budget_min: number | null
          budget_type: string | null
          client_country: string | null
          client_meta: Json | null
          client_name: string | null
          created_at: string
          description: string | null
          id: string
          scanned_at: string
          score: number | null
          score_reasoning: string | null
          scored_at: string | null
          source: string
          source_job_id: string | null
          status: Database["public"]["Enums"]["job_status"]
          title: string
          updated_at: string
          url: string | null
          user_id: string
        }
        Insert: {
          budget_max?: number | null
          budget_min?: number | null
          budget_type?: string | null
          client_country?: string | null
          client_meta?: Json | null
          client_name?: string | null
          created_at?: string
          description?: string | null
          id?: string
          scanned_at?: string
          score?: number | null
          score_reasoning?: string | null
          scored_at?: string | null
          source?: string
          source_job_id?: string | null
          status?: Database["public"]["Enums"]["job_status"]
          title: string
          updated_at?: string
          url?: string | null
          user_id: string
        }
        Update: {
          budget_max?: number | null
          budget_min?: number | null
          budget_type?: string | null
          client_country?: string | null
          client_meta?: Json | null
          client_name?: string | null
          created_at?: string
          description?: string | null
          id?: string
          scanned_at?: string
          score?: number | null
          score_reasoning?: string | null
          scored_at?: string | null
          source?: string
          source_job_id?: string | null
          status?: Database["public"]["Enums"]["job_status"]
          title?: string
          updated_at?: string
          url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          channel: string
          contact: string | null
          created_at: string
          id: string
          name: string
          notes: string | null
          score: number | null
          status: Database["public"]["Enums"]["lead_status"]
          updated_at: string
          user_id: string
        }
        Insert: {
          channel?: string
          contact?: string | null
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          score?: number | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          channel?: string
          contact?: string | null
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          score?: number | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      memory_events: {
        Row: {
          content: string
          created_at: string
          id: string
          kind: string
          metadata: Json | null
          pinned: boolean
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          kind: string
          metadata?: Json | null
          pinned?: boolean
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          kind?: string
          metadata?: Json | null
          pinned?: boolean
          user_id?: string
        }
        Relationships: []
      }
      outreach_logs: {
        Row: {
          channel: string
          direction: string
          id: string
          lead_id: string | null
          message: string
          reply: string | null
          sent_at: string
          user_id: string
        }
        Insert: {
          channel?: string
          direction?: string
          id?: string
          lead_id?: string | null
          message: string
          reply?: string | null
          sent_at?: string
          user_id: string
        }
        Update: {
          channel?: string
          direction?: string
          id?: string
          lead_id?: string | null
          message?: string
          reply?: string | null
          sent_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "outreach_logs_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      proposals: {
        Row: {
          ace_notes: string | null
          bid_amount: number | null
          content: string
          created_at: string
          id: string
          job_id: string
          model: string | null
          rag_context: Json | null
          status: Database["public"]["Enums"]["proposal_status"]
          updated_at: string
          user_id: string
          version: number
        }
        Insert: {
          ace_notes?: string | null
          bid_amount?: number | null
          content: string
          created_at?: string
          id?: string
          job_id: string
          model?: string | null
          rag_context?: Json | null
          status?: Database["public"]["Enums"]["proposal_status"]
          updated_at?: string
          user_id: string
          version?: number
        }
        Update: {
          ace_notes?: string | null
          bid_amount?: number | null
          content?: string
          created_at?: string
          id?: string
          job_id?: string
          model?: string | null
          rag_context?: Json | null
          status?: Database["public"]["Enums"]["proposal_status"]
          updated_at?: string
          user_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "proposals_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_settings: {
        Row: {
          bio: string | null
          created_at: string
          daily_submit_limit: number
          default_hourly_rate: number | null
          preferred_model: string
          skills: string[] | null
          telegram_chat_id: string | null
          updated_at: string
          user_id: string
          worker_token_hash: string | null
        }
        Insert: {
          bio?: string | null
          created_at?: string
          daily_submit_limit?: number
          default_hourly_rate?: number | null
          preferred_model?: string
          skills?: string[] | null
          telegram_chat_id?: string | null
          updated_at?: string
          user_id: string
          worker_token_hash?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          daily_submit_limit?: number
          default_hourly_rate?: number | null
          preferred_model?: string
          skills?: string[] | null
          telegram_chat_id?: string | null
          updated_at?: string
          user_id?: string
          worker_token_hash?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      approval_decision: "pending" | "approved" | "rejected"
      job_status:
        | "new"
        | "scored"
        | "proposed"
        | "approved"
        | "submitted"
        | "won"
        | "lost"
        | "archived"
      lead_status:
        | "new"
        | "contacted"
        | "replied"
        | "qualified"
        | "converted"
        | "lost"
      proposal_status:
        | "draft"
        | "pending_approval"
        | "approved"
        | "rejected"
        | "submitted"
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
      approval_decision: ["pending", "approved", "rejected"],
      job_status: [
        "new",
        "scored",
        "proposed",
        "approved",
        "submitted",
        "won",
        "lost",
        "archived",
      ],
      lead_status: [
        "new",
        "contacted",
        "replied",
        "qualified",
        "converted",
        "lost",
      ],
      proposal_status: [
        "draft",
        "pending_approval",
        "approved",
        "rejected",
        "submitted",
      ],
    },
  },
} as const
