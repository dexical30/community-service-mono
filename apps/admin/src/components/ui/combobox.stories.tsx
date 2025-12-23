import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Combobox,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxItem,
  ComboboxInput,
  ComboboxEmpty,
} from './combobox'
import { useState } from 'react'

const meta = {
  title: 'UI/Combobox',
  component: Combobox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Combobox>

export default meta
type Story = StoryObj<typeof meta>

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'angular', label: 'Angular' },
]

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState('')

    return (
      <Combobox open={open} onOpenChange={setOpen}>
        <ComboboxTrigger className="w-[200px]">
          <ComboboxInput
            placeholder="Select framework..."
            value={frameworks.find((f) => f.value === value)?.label || ''}
          />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          {frameworks.map((framework) => (
            <ComboboxItem
              key={framework.value}
              value={framework.value}
              onSelect={() => {
                setValue(framework.value === value ? '' : framework.value)
                setOpen(false)
              }}
            >
              {framework.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </Combobox>
    )
  },
}
