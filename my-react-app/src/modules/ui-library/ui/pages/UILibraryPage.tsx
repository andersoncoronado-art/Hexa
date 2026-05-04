import { useState } from 'react'
import {
  Mail, Search, Star, AlertCircle, Plus, Info, Bell,
  Download, Settings, User, LogOut, Trash2, Edit,
} from 'lucide-react'
import {
  Button, Input, Select, Badge, Card, CardHeader, CardBody,
  Toggle, Avatar, Spinner, Empty, Table, type Column,
  Alert, Skeleton, SkeletonCard, SkeletonTable,
  Progress, Tooltip, Loader, Divider, Dropdown, type DropdownItem,
  CustomSelect, type CustomSelectOption,
  ColorPicker, Toaster, toast,
} from '@/shared/ui'

// ─── Section wrapper ──────────────────────────────────────────────────────────

function Section({ id, title, description, children }: {
  id?: string; title: string; description?: string; children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-4">
      <div className="flex items-center gap-3 mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-[rgb(var(--dark-text))]">{title}</h2>
          {description && <p className="text-xs text-slate-500 dark:text-[rgb(var(--dark-text2))] mt-0.5">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

// ─── Demo data ────────────────────────────────────────────────────────────────

interface Demo { id: number; name: string; role: string; status: string }
const TABLE_DATA: Demo[] = [
  { id: 1, name: 'Alice Torres',  role: 'Admin', status: 'active'   },
  { id: 2, name: 'Bob Ramírez',   role: 'User',  status: 'inactive' },
  { id: 3, name: 'Carol Méndez',  role: 'User',  status: 'active'   },
]
const TABLE_COLS: Column<Demo>[] = [
  { key: 'id',     header: 'ID',     width: '60px', sortable: true },
  { key: 'name',   header: 'Nombre', sortable: true },
  { key: 'role',   header: 'Rol' },
  {
    key: 'status', header: 'Estado',
    render: (row: Demo) => (
      <Badge variant={row.status === 'active' ? 'success' : 'slate'} dot>
        {row.status === 'active' ? 'Activo' : 'Inactivo'}
      </Badge>
    ),
  },
]

const SELECT_OPTIONS: CustomSelectOption[] = [
  { value: 'admin', label: 'Administrador', description: 'Acceso completo al sistema' },
  { value: 'user',  label: 'Usuario',       description: 'Acceso básico' },
  { value: 'guest', label: 'Invitado',      description: 'Solo lectura' },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export function UILibraryPage() {
  const [toggle1, setToggle1] = useState(true)
  const [toggle2, setToggle2] = useState(false)
  const [sort, setSort] = useState<{ key: string; dir: 'asc' | 'desc' }>({ key: 'id', dir: 'asc' })
  const [progress, setProgress] = useState(65)
  const [color, setColor] = useState('#006941')
  const [selectVal, setSelectVal] = useState('')

  const handleSort = (key: string) =>
    setSort(s => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }))

  const dropdownItems: DropdownItem[] = [
    { label: 'Editar',    icon: <Edit size={13} />,    onClick: () => toast.info('Editando…') },
    { label: 'Descargar', icon: <Download size={13} />, onClick: () => toast.success('Descargado') },
    { label: 'Eliminar',  icon: <Trash2 size={13} />,  onClick: () => toast.error('Eliminado'), variant: 'danger', dividerBefore: true },
  ]

  // TOC items
  const sections = [
    'Button', 'Badge', 'Avatar', 'Toggle', 'Input', 'Select', 'Alert',
    'Progress', 'Skeleton', 'Spinner', 'Loader', 'Tooltip', 'Divider',
    'Dropdown', 'ColorPicker', 'Toast', 'Card', 'Table', 'Empty',
  ]

  return (
    <div className="flex gap-6 min-h-full">
      <Toaster />

      {/* ── TOC sidebar ─────────────────────────────────── */}
      <aside className="hidden 2xl:block w-44 flex-shrink-0 sticky top-4 self-start">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-[rgb(var(--dark-muted))] mb-3">
          Componentes
        </p>
        <nav className="space-y-0.5">
          {sections.map(s => (
            <a
              key={s}
              href={`#${s.toLowerCase()}`}
              className="block text-xs py-1 px-2 rounded-lg text-slate-500 dark:text-[rgb(var(--dark-text2))]
                hover:bg-[rgb(var(--p-50))] hover:text-[rgb(var(--p-700))] dark:hover:bg-[rgb(var(--dark-hover))] transition-colors"
            >
              {s}
            </a>
          ))}
        </nav>
      </aside>

      {/* ── Component grid ──────────────────────────────── */}
      <div className="flex-1 min-w-0 space-y-10">

        {/* Header */}
        <div className="pb-6 border-b border-slate-100 dark:border-[rgb(var(--dark-border))]">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-[rgb(var(--dark-text))]">UI Library</h1>
          <p className="text-sm text-slate-500 dark:text-[rgb(var(--dark-text2))] mt-1">
            Catálogo de todos los componentes disponibles en{' '}
            <code className="text-xs bg-slate-100 dark:bg-[rgb(var(--dark-surface2))] px-1.5 py-0.5 rounded">@/shared/ui</code>.
            Todos respetan el tema y el modo oscuro.
          </p>
        </div>

        {/* ── Button ── */}
        <Section id="button" title="Button" description="Variantes, tamaños, estados de carga y deshabilitado.">
          <Card padding="md">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="outline">Outline</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="xs">Extra small</Button>
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button loading>Loading…</Button>
                <Button disabled>Disabled</Button>
                <Button size="sm"><Plus size={14} /> Con ícono</Button>
              </div>
            </div>
          </Card>
        </Section>

        {/* ── Badge ── */}
        <Section id="badge" title="Badge" description="Etiquetas de estado, categorías y conteos.">
          <Card padding="md">
            <div className="flex flex-wrap gap-2">
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success" dot>Activo</Badge>
              <Badge variant="warning" dot>Advertencia</Badge>
              <Badge variant="danger" dot>Error</Badge>
              <Badge variant="slate">Slate</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </Card>
        </Section>

        {/* ── Avatar ── */}
        <Section id="avatar" title="Avatar" description="Foto, iniciales o fallback genérico en cinco tamaños.">
          <Card padding="md">
            <div className="flex flex-wrap gap-4 items-end">
              <Avatar size="xs" name="Alice T" />
              <Avatar size="sm" name="Bob R" />
              <Avatar size="md" name="Carol M" />
              <Avatar size="lg" name="David P" />
              <Avatar size="xl" name="Eva L" />
              <Avatar size="md" src="https://i.pravatar.cc/80" name="Con foto" />
              <Avatar size="md" />
            </div>
          </Card>
        </Section>

        {/* ── Toggle ── */}
        <Section id="toggle" title="Toggle" description="Interruptor booleano con label, descripción y variantes.">
          <Card padding="md">
            <div className="space-y-4 max-w-sm">
              <Toggle checked={toggle1} onChange={setToggle1} label="Modo oscuro" description="Cambia la apariencia de la app" />
              <Toggle checked={toggle2} onChange={setToggle2} label="Notificaciones" />
              <Toggle checked size="sm" onChange={() => {}} label="Tamaño pequeño" />
              <Toggle checked={false} onChange={() => {}} label="Deshabilitado" disabled />
            </div>
          </Card>
        </Section>

        {/* ── Input ── */}
        <Section id="input" title="Input" description="Campo de texto con label, error, hint e íconos leading/trailing.">
          <Card padding="md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Correo" type="email" placeholder="tu@email.com" />
              <Input label="Con ícono" leading={<Mail size={15} />} placeholder="tu@email.com" />
              <Input label="Búsqueda" leading={<Search size={15} />} placeholder="Buscar…" trailing={<Star size={15} />} />
              <Input label="Con error" error="Este campo es requerido" placeholder="Requerido" />
              <Input label="Con hint" hint="Mínimo 8 caracteres" type="password" placeholder="••••••••" />
              <Input label="Deshabilitado" disabled value="No editable" />
            </div>
          </Card>
        </Section>

        {/* ── Select ── */}
        <Section id="select" title="Select" description="Selector nativo y CustomSelect con descripción y búsqueda.">
          <Card padding="md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Rol (nativo)"
                placeholder="Selecciona…"
                options={[{ value: 'admin', label: 'Admin' }, { value: 'user', label: 'Usuario' }]}
              />
              <CustomSelect
                label="Rol (custom)"
                options={SELECT_OPTIONS}
                value={selectVal}
                onChange={setSelectVal}
                searchable
                clearable
                placeholder="Selecciona un rol…"
              />
            </div>
          </Card>
        </Section>

        {/* ── Alert ── */}
        <Section id="alert" title="Alert" description="Mensajes informativos, de éxito, advertencia y error.">
          <div className="space-y-3">
            <Alert variant="info"><Info size={14} className="flex-shrink-0 mt-0.5" /> Esto es un mensaje informativo sobre el sistema.</Alert>
            <Alert variant="success">Los cambios se guardaron correctamente.</Alert>
            <Alert variant="warning">Esta acción no se puede deshacer. Procede con cuidado.</Alert>
            <Alert variant="error" dismissible>Ocurrió un error al procesar la solicitud. Intenta de nuevo.</Alert>
          </div>
        </Section>

        {/* ── Progress ── */}
        <Section id="progress" title="Progress" description="Barra de progreso con valor y variantes de color.">
          <Card padding="md">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-500 dark:text-[rgb(var(--dark-text2))]">
                  <span>Progreso</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>
              <Progress value={30} color="warning" />
              <Progress value={90} color="danger" size="sm" />
              <Progress value={50} color="primary" size="lg" />
              <div className="flex gap-2">
                <Button size="xs" variant="ghost" onClick={() => setProgress(p => Math.max(0, p - 10))}>–10</Button>
                <Button size="xs" variant="ghost" onClick={() => setProgress(p => Math.min(100, p + 10))}>+10</Button>
              </div>
            </div>
          </Card>
        </Section>

        {/* ── Skeleton ── */}
        <Section id="skeleton" title="Skeleton" description="Indicadores de carga para texto, cards y tablas.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card padding="md">
              <div className="space-y-3">
                <Skeleton width="60%" height="1.25rem" />
                <Skeleton width="90%" height="0.875rem" />
                <Skeleton width="75%" height="0.875rem" />
                <div className="flex gap-3 mt-4">
                  <Skeleton width="2.5rem" height="2.5rem" rounded="full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton height="0.875rem" />
                    <Skeleton width="60%" height="0.75rem" />
                  </div>
                </div>
              </div>
            </Card>
            <SkeletonCard />
          </div>
          <div className="mt-4">
            <Card padding="none">
              <SkeletonTable rows={3} cols={4} />
            </Card>
          </div>
        </Section>

        {/* ── Spinner ── */}
        <Section id="spinner" title="Spinner" description="Indicador de carga circular en cuatro tamaños.">
          <Card padding="md">
            <div className="flex flex-wrap gap-8 items-center">
              <Spinner size="xs" />
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" label="Cargando…" />
            </div>
          </Card>
        </Section>

        {/* ── Loader ── */}
        <Section id="loader" title="Loader" description="Loader de pantalla completa o inline para transiciones.">
          <Card padding="md">
            <div className="flex gap-6 items-center">
              <Loader size="sm" />
              <Loader size="md" />
              <Loader size="lg" />
            </div>
          </Card>
        </Section>

        {/* ── Tooltip ── */}
        <Section id="tooltip" title="Tooltip" description="Texto contextual al pasar el cursor sobre un elemento.">
          <Card padding="md">
            <div className="flex flex-wrap gap-4">
              <Tooltip content="Información adicional aquí">
                <Button variant="ghost"><Info size={14} /> Hover me (top)</Button>
              </Tooltip>
              <Tooltip content="Abajo del elemento" position="bottom">
                <Button variant="outline">Bottom</Button>
              </Tooltip>
              <Tooltip content="A la derecha" position="right">
                <Button variant="secondary">Right</Button>
              </Tooltip>
            </div>
          </Card>
        </Section>

        {/* ── Divider ── */}
        <Section id="divider" title="Divider" description="Separador horizontal para secciones de contenido.">
          <Card padding="md">
            <p className="text-sm text-slate-600 dark:text-[rgb(var(--dark-text2))]">Contenido arriba</p>
            <Divider />
            <p className="text-sm text-slate-600 dark:text-[rgb(var(--dark-text2))]">Contenido abajo</p>
            <Divider label="O continúa con" />
            <p className="text-sm text-slate-600 dark:text-[rgb(var(--dark-text2))]">Más contenido</p>
          </Card>
        </Section>

        {/* ── Dropdown ── */}
        <Section id="dropdown" title="Dropdown" description="Menú contextual con ítems, íconos, variantes y divisores.">
          <Card padding="md">
            <div className="flex gap-3 flex-wrap">
              <Dropdown
                trigger={<Button variant="secondary"><Settings size={14} /> Acciones <Bell size={12} /></Button>}
                items={dropdownItems}
              />
              <Dropdown
                trigger={<Button variant="ghost"><User size={14} /> Usuario</Button>}
                items={[
                  { label: 'Mi perfil',    icon: <User size={13} />, onClick: () => {} },
                  { label: 'Ajustes',      icon: <Settings size={13} />, onClick: () => {} },
                  { label: 'Cerrar sesión', icon: <LogOut size={13} />, variant: 'danger', dividerBefore: true, onClick: () => {} },
                ]}
                align="right"
              />
            </div>
          </Card>
        </Section>

        {/* ── ColorPicker ── */}
        <Section id="colorpicker" title="ColorPicker" description="Selector de color con slider HSL, presets y entrada hex. Sin modales.">
          <Card padding="md">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ColorPicker value={color} onChange={setColor} />
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold text-slate-500 dark:text-[rgb(var(--dark-text2))] uppercase tracking-wider">
                  Muestra
                </p>
                <div className="rounded-2xl p-4 space-y-2" style={{ backgroundColor: color + '18' }}>
                  <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: color }} />
                  <p className="text-sm font-semibold" style={{ color }}>Color seleccionado</p>
                  <code className="text-xs">{color}</code>
                </div>
              </div>
            </div>
          </Card>
        </Section>

        {/* ── Toast ── */}
        <Section id="toast" title="Toast" description="Notificaciones imperativas con 4 variantes. El Toaster se monta una vez en la app.">
          <Card padding="md">
            <div className="flex flex-wrap gap-2">
              <Button variant="ghost" onClick={() => toast.info('Mensaje informativo')}>
                <Info size={14} /> Info
              </Button>
              <Button variant="ghost" onClick={() => toast.success('¡Operación exitosa!')}>
                <Badge variant="success" dot>Success</Badge>
              </Button>
              <Button variant="ghost" onClick={() => toast.warning('Atención: revisa los datos')}>
                <Badge variant="warning" dot>Warning</Badge>
              </Button>
              <Button variant="ghost" onClick={() => toast.error('Error al guardar los cambios')}>
                <Badge variant="danger" dot>Error</Badge>
              </Button>
            </div>
          </Card>
        </Section>

        {/* ── Card ── */}
        <Section id="card" title="Card" description="Contenedor de superficie con variantes de padding y estados interactivos.">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card padding="sm"><p className="text-sm text-slate-600 dark:text-[rgb(var(--dark-text2))]">padding="sm"</p></Card>
            <Card padding="md"><p className="text-sm text-slate-600 dark:text-[rgb(var(--dark-text2))]">padding="md"</p></Card>
            <Card hover onClick={() => toast.info('Card clickeada')}>
              <p className="text-sm text-slate-600 dark:text-[rgb(var(--dark-text2))]">hover + onClick</p>
            </Card>
            <Card className="sm:col-span-3" padding="none">
              <CardHeader><p className="font-medium text-slate-800 dark:text-[rgb(var(--dark-text))] text-sm">CardHeader</p></CardHeader>
              <CardBody><p className="text-sm text-slate-500 dark:text-[rgb(var(--dark-text2))]">CardBody — ideal para contenido estructurado.</p></CardBody>
            </Card>
          </div>
        </Section>

        {/* ── Table ── */}
        <Section id="table" title="Table" description="Tabla con ordenamiento, estados de carga y filas clickeables.">
          <Card padding="none">
            <Table<Demo>
              columns={TABLE_COLS}
              data={TABLE_DATA}
              rowKey={r => r.id}
              sort={sort}
              onSort={handleSort}
            />
          </Card>
        </Section>

        {/* ── Empty ── */}
        <Section id="empty" title="Empty" description="Estado vacío con ícono, título, descripción y acción opcional.">
          <Card padding="none">
            <Empty
              icon={AlertCircle}
              title="Sin resultados"
              description="Ajusta los filtros o crea un nuevo elemento para comenzar."
              action={{ label: 'Crear elemento', onClick: () => toast.success('¡Elemento creado!') }}
            />
          </Card>
        </Section>

      </div>
    </div>
  )
}
