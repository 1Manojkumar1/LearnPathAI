export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    full_name: string | null
                    parent_email: string | null
                    created_at: string
                }
                Insert: {
                    id: string
                    full_name?: string | null
                    parent_email?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    full_name?: string | null
                    parent_email?: string | null
                    created_at?: string
                }
            }
            learning_paths: {
                Row: {
                    id: string
                    user_id: string
                    topic: string
                    difficulty: string
                    estimated_duration: string | null
                    created_at: string
                    status: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    topic: string
                    difficulty: string
                    estimated_duration?: string | null
                    created_at?: string
                    status?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    topic?: string
                    difficulty?: string
                    estimated_duration?: string | null
                    created_at?: string
                    status?: string
                }
            }
            lessons: {
                Row: {
                    id: string
                    path_id: string
                    title: string
                    description: string | null
                    estimated_time: string | null
                    outcome: string | null
                    external_resources: Json | null
                    order_index: number
                    created_at: string
                }
                Insert: {
                    id?: string
                    path_id: string
                    title: string
                    description?: string | null
                    estimated_time?: string | null
                    outcome?: string | null
                    external_resources?: Json | null
                    order_index: number
                    created_at?: string
                }
                Update: {
                    id?: string
                    path_id?: string
                    title?: string
                    description?: string | null
                    estimated_time?: string | null
                    outcome?: string | null
                    external_resources?: Json | null
                    order_index?: number
                    created_at?: string
                }
            }
            streaks: {
                Row: {
                    user_id: string
                    current_streak: number
                    last_activity_date: string | null
                    updated_at: string
                }
                Insert: {
                    user_id: string
                    current_streak?: number
                    last_activity_date?: string | null
                    updated_at?: string
                }
                Update: {
                    user_id?: string
                    current_streak?: number
                    last_activity_date?: string | null
                    updated_at?: string
                }
            }
            points: {
                Row: {
                    user_id: string
                    total_points: number
                    updated_at: string
                }
                Insert: {
                    user_id: string
                    total_points?: number
                    updated_at?: string
                }
                Update: {
                    user_id?: string
                    total_points?: number
                    updated_at?: string
                }
            }
            advanced_mode_status: {
                Row: {
                    user_id: string
                    is_active: boolean
                    expires_at: string | null
                }
                Insert: {
                    user_id: string
                    is_active?: boolean
                    expires_at?: string | null
                }
                Update: {
                    user_id?: string
                    is_active?: boolean
                    expires_at?: string | null
                }
            }
            lesson_progress: {
                Row: {
                    id: string
                    user_id: string
                    lesson_id: string
                    completed: boolean
                    completed_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    lesson_id: string
                    completed?: boolean
                    completed_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    lesson_id?: string
                    completed?: boolean
                    completed_at?: string | null
                }
            }
        }
    }
}
