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
import { componentsPanelContent } from './demoData.js'
import { ProjectTable } from './ProjectTable.jsx'

export function ComponentsPanel({ onOpenModal, onToast }) {
  const { actions, forms, controls, dateTime, table, upload, pagination } = componentsPanelContent

  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader {...actions.header} />
          <div className="space-y-5 p-5">
            <div className="flex flex-wrap gap-2">
              {actions.buttons.map((button) => (
                <Button
                  key={button.label}
                  variant={button.variant}
                  onClick={button.action === 'openModal' ? onOpenModal : undefined}
                >
                  {button.label}
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {actions.badges.map((badge) => (
                <Badge key={badge.label} tone={badge.tone}>{badge.label}</Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {actions.toastButtons.map((button) => (
                <Button key={button.type} variant="outline" onClick={() => onToast(button.type)}>
                  <Icon name={button.icon} size={17} /> {button.label}
                </Button>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader {...forms.header} />
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            {forms.inputs.map((input) => <Input key={input.label} {...input} />)}
          </div>
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.82fr_1.18fr]">
        <Card>
          <CardHeader {...controls.header} />
          <div className="space-y-6 p-5">
            <div className="space-y-2">
              {controls.toggles.map((toggle) => <Toggle key={toggle.label} {...toggle} />)}
            </div>
            <div className="border-t border-border-soft pt-5">
              <div className="space-y-5">
                {controls.sliders.map((slider) => <Slider key={slider.label} {...slider} />)}
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader {...dateTime.header} />
          <div className="p-5">
            <DateTimePicker />
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader {...table.header} />
        <div className="p-2 pt-3"><ProjectTable /></div>
      </Card>

      <Card>
        <CardHeader {...upload.header} />
        <div className="p-5">
          <ImageUpload />
        </div>
      </Card>

      <Card>
        <CardHeader {...pagination.header} />
        <div className="p-5">
          <Pagination
            totalItems={pagination.totalItems}
            defaultPage={pagination.defaultPage}
            defaultPageSize={pagination.defaultPageSize}
          />
        </div>
      </Card>
    </div>
  )
}
