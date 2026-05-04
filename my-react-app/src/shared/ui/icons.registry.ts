/**
 * Registry de iconos: mapea nombre (string guardado en BD) → componente Lucide.
 * Úsalo siempre que necesites resolver un icono dinámico.
 */
import {
  LayoutDashboard, Users, ShieldCheck, Settings, UserCircle,
  Lock, User, SlidersHorizontal, Layers, Component, Navigation,
  Home, Bell, Search, Plus, Pencil, Trash2, Save, X, ChevronDown,
  ChevronRight, ChevronLeft, Menu, LogOut, Eye, EyeOff, Check,
  AlertCircle, Info, Star, Activity, Clock, TrendingUp, Globe,
  Key, Camera, Loader2, Upload, Download, FileText, Mail,
  Shield, Database, Server, Cpu, Wifi, type LucideIcon,
} from 'lucide-react'

export const ICONS: Record<string, LucideIcon> = {
  LayoutDashboard, Users, ShieldCheck, Settings, UserCircle,
  Lock, User, SlidersHorizontal, Layers, Component, Navigation,
  Home, Bell, Search, Plus, Pencil, Trash2, Save, X, ChevronDown,
  ChevronRight, ChevronLeft, Menu, LogOut, Eye, EyeOff, Check,
  AlertCircle, Info, Star, Activity, Clock, TrendingUp, Globe,
  Key, Camera, Loader2, Upload, Download, FileText, Mail,
  Shield, Database, Server, Cpu, Wifi,
}

export function getIcon(name: string): LucideIcon {
  return ICONS[name] ?? Settings
}
