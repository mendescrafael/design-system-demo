import {
  Badge,
  Button,
  Card,
  CardHeader,
  DateTimePicker,
  Icon,
  ImageUpload,
  Input,
  Pagination,
  Slider,
  Toggle,
} from '../components/index.js'
import { ProjectTable } from './ProjectTable.jsx'

export function ComponentsPanel({ onOpenModal, onToast }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader eyebrow="Actions" title="Buttons & Badges" description="Ações em formato pill; bordas aparecem somente na variante outline." />
          <div className="space-y-5 p-5">
            <div className="flex flex-wrap gap-2">
              <Button onClick={onOpenModal}>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="success">Ativo</Badge>
              <Badge tone="warning">Pendente</Badge>
              <Badge tone="danger">Falhou</Badge>
              <Badge tone="info">Processando</Badge>
              <Badge tone="accent">Novo</Badge>
              <Badge>Rascunho</Badge>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button variant="outline" onClick={() => onToast('success')}><Icon name="circleCheck" size={17} /> Sucesso</Button>
              <Button variant="outline" onClick={() => onToast('info')}><Icon name="info" size={17} /> Informação</Button>
              <Button variant="outline" onClick={() => onToast('warning')}><Icon name="alertTriangle" size={17} /> Aviso</Button>
              <Button variant="outline" onClick={() => onToast('error')}><Icon name="circleX" size={17} /> Erro</Button>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader eyebrow="Forms" title="Inputs" description="Campos em formato pill, com borda neutra, surface e ring de foco derivado do token accent." />
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <Input label="Pesquisar" icon="search" clearable placeholder="Buscar cliente..." />
            <Input label="E-mail" placeholder="nome@empresa.com" hint="Usado para notificações da conta." />
            <Input className="sm:col-span-2" label="Identificador técnico" defaultValue="acc_01J8N7M2Q4" />
          </div>
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.82fr_1.18fr]">
        <Card>
          <CardHeader eyebrow="Controls" title="Toggle & Slider" description="Controles compactos, acessíveis e orientados a estado." />
          <div className="space-y-6 p-5">
            <div className="space-y-2">
              <Toggle label="Notificações automáticas" description="Receber alertas sobre mudanças importantes." defaultChecked />
              <Toggle label="Modo compacto" description="Reduz a densidade vertical das listagens." />
              <Toggle label="Acesso externo" description="Indisponível neste ambiente de demonstração." disabled />
            </div>
            <div className="border-t border-border-soft pt-5">
              <div className="space-y-5">
                <Slider label="Limite de uso" defaultValue={68} suffix="%" />
                <Slider label="Retenção" min={7} max={90} defaultValue={30} suffix=" dias" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader eyebrow="Date & Time" title="Data e hora" description="Input compacto com calendário moderno, horário e formato regional brasileiro." />
          <div className="p-5">
            <DateTimePicker />
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader eyebrow="Data display" title="Tabela" description="Separação por superfície e zebra striping, sem divisórias automáticas." />
        <div className="p-2 pt-3"><ProjectTable /></div>
      </Card>

      <Card>
        <CardHeader eyebrow="Files" title="Upload de imagens" description="Seleção múltipla por clique ou arraste, com validação e preview local." />
        <div className="p-5">
          <ImageUpload />
        </div>
      </Card>

      <Card>
        <CardHeader eyebrow="Navigation" title="Paginação" description="Navegação por páginas com total de itens e controle de quantidade exibida." />
        <div className="p-5">
          <Pagination totalItems={248} defaultPage={1} defaultPageSize={25} />
        </div>
      </Card>
    </div>
  )
}
