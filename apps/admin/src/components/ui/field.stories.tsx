import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
} from './field'
import { Input } from './input'

const meta = {
  title: 'UI/Field',
  component: Field,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Field className="w-[300px]">
      <FieldLabel htmlFor="name">Name</FieldLabel>
      <Input id="name" placeholder="Enter your name" />
      <FieldDescription>This is your display name.</FieldDescription>
    </Field>
  ),
}

export const WithError: Story = {
  render: () => (
    <Field className="w-[300px]" data-invalid="true">
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <Input id="email" placeholder="Enter your email" aria-invalid="true" />
      <FieldError>Email is required</FieldError>
    </Field>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <Field className="w-[400px]" orientation="horizontal">
      <FieldLabel htmlFor="username">Username</FieldLabel>
      <Input id="username" placeholder="johndoe" />
    </Field>
  ),
}

export const WithFieldGroup: Story = {
  render: () => (
    <FieldGroup className="w-[300px]">
      <Field>
        <FieldLabel htmlFor="first-name">First Name</FieldLabel>
        <Input id="first-name" placeholder="John" />
      </Field>
      <Field>
        <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
        <Input id="last-name" placeholder="Doe" />
      </Field>
    </FieldGroup>
  ),
}
