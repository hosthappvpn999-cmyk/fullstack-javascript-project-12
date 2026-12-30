import { useAuth, useNotify } from '../store/index.js'
import { useTranslation } from 'react-i18next'
import { Anchor, Button, Paper, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core'
import { hasLength, matchesField, useForm } from '@mantine/form'
import { Link, useNavigate } from 'react-router-dom'
import request from '../api.js'

export default function AuthForm({ signup = false }) {
  const { t } = useTranslation()
  const notify = useNotify()
  const navigate = useNavigate()
  const logIn = useAuth((state) => state.logIn)
  const form = useForm({
    initialValues: { username: '', password: '', confirmation: '' },
    validate: signup ? {
      username: hasLength({ min: 3, max: 20 }, t('errors.length')),
      password: hasLength({ min: 6 }, t('errors.passwordLength')),
      confirmation: matchesField('password', t('errors.mismatch')),
    } : {},
    transformValues: ({ username, password }) => ({ username, password }),
  })

  const submit = async (values) => {
    try {
      const user = await request(signup ? '/signup' : '/login', { method: 'POST', body: values })
      logIn(user)
      navigate('/')
    } catch (error) {
      if (error.status === 409) {
        form.setFieldError('username', t('errors.usernameTaken'))
      } else if (error.status === 401) {
        form.setFieldError('password', t('errors.credentials'))
      } else {
        notify(t('errors.network'), 'red')
      }
    }
  }

  return (
    <Paper withBorder shadow="sm" p="xl" w="100%" maw={420} m="auto">
      <form onSubmit={form.onSubmit(submit)}>
        <Stack>
          <Title order={1} ta="center">{signup ? t('auth.signup') : t('auth.login')}</Title>
          <TextInput
            label={signup ? t('auth.username') : t('auth.nickname')}
            name="username"
            autoComplete="username"
            autoFocus
            required
            withAsterisk={false}
            {...form.getInputProps('username')}
          />
          <PasswordInput
            label={t('auth.password')}
            name="password"
            visibilityToggleButtonProps={{ 'aria-label': t('showPassword') }}
            autoComplete={signup ? 'new-password' : 'current-password'}
            required
            withAsterisk={false}
            {...form.getInputProps('password')}
          />
          {signup && (
            <PasswordInput
              label={t('auth.confirmation')}
              name="confirmation"
              visibilityToggleButtonProps={{ 'aria-label': t('showPassword') }}
              autoComplete="new-password"
              required
              withAsterisk={false}
              {...form.getInputProps('confirmation')}
            />
          )}
          <Button type="submit" loading={form.submitting}>
            {signup ? t('auth.register') : t('auth.login')}
          </Button>
        </Stack>
      </form>
      {!signup && (
        <Text ta="center" mt="lg" size="sm">
          {t('auth.noAccount')} <Anchor component={Link} to="/signup" size="sm">{t('auth.signup')}</Anchor>
        </Text>
      )}
    </Paper>
  )
}
