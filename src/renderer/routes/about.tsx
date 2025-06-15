import { Anchor, Box, Button, Container, Divider, Flex, Image, Popover, Stack, Text, Title } from '@mantine/core'
import { createFileRoute } from '@tanstack/react-router'
import iconPNG from '@/static/icon.png'
import useVersion from '@/hooks/useVersion'
import { useTranslation } from 'react-i18next'
import { Fragment, ReactElement } from 'react'
import BrandX from '@/components/icons/BrandX'
import BrandWechat from '@/components/icons/BrandWechat'
import BrandRedNote from '@/components/icons/BrandRedNote'
import {
  IconAlertTriangle,
  IconChevronRight,
  IconClipboard,
  IconFileText,
  IconHome,
  IconMail,
  IconMessage2,
  IconPencil,
} from '@tabler/icons-react'
import { useDisclosure } from '@mantine/hooks'
import IMG_WECHAT_QRCODE from '@/static/wechat_qrcode.png'
import BrandGithub from '@/components/icons/BrandGithub'
import { useAtomValue } from 'jotai'
import { languageAtom } from '@/stores/atoms'
import platform from '@/platform'
import Page from '@/components/Page'
import { useIsSmallScreen } from '@/hooks/useScreenChange'

export const Route = createFileRoute('/about')({
  component: RouteComponent,
})

function RouteComponent() {
  const { t, i18n: _i18n } = useTranslation()
  const version = useVersion()
  const isSmallScreen = useIsSmallScreen()

  return (
    <Page title={t('About')}>
      <Container size="md" p={0}>
        <Stack gap="xxl" px={isSmallScreen ? 'sm' : 'md'} py={isSmallScreen ? 'xl' : 'md'} align="center">
          <Image h={100} w={100} mah={'20vw'} maw={'20vw'} src={iconPNG} style={{ borderRadius: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }} />
          <Title order={4} lh={1.5} mt="md" mb="xs">
            Chatbox {version.version ? `(v${version.version})` : ''}
          </Title>
          <Text size="lg" fw={600} mb="xs">{t('about-slogan')}</Text>
          <Text c="chatbox-tertiary" size="md" mb="md" style={{ maxWidth: 480, textAlign: 'center' }}>{t('about-introduction')}</Text>
        </Stack>
      </Container>
    </Page>
  )
}

function WechatQRCode() {
  const { t } = useTranslation()
  const [opened, { close, open }] = useDisclosure(false)
  return (
    <Popover position="top" withArrow shadow="md" opened={opened}>
      <Popover.Target>
        <Text onMouseEnter={open} onMouseLeave={close} c="chatbox-brand" className="cursor-pointer">
          {t('QR Code')}
        </Text>
      </Popover.Target>
      <Popover.Dropdown style={{ pointerEvents: 'none' }}>
        <Image src={IMG_WECHAT_QRCODE} alt="wechat qrcode" w={160} h={160} />
      </Popover.Dropdown>
    </Popover>
  )
}

function List(props: { children: ReactElement[] }) {
  return (
    <Stack gap={0} className="rounded-lg bg-[var(--mantine-color-chatbox-background-secondary-text)]">
      {props.children.map((child, index) => (
        <Fragment key={`child-${index}`}>
          {child}
          {index !== props.children.length - 1 && <Divider />}
        </Fragment>
      ))}
    </Stack>
  )
}

function ListItem({
  icon,
  title,
  link,
  value,
  right,
}: {
  icon: ReactElement
  title: string
  link?: string
  value?: string
  right?: ReactElement
}) {
  return (
    <Flex
      px="md"
      py="sm"
      gap="xs"
      align="center"
      className={link ? 'cursor-pointer' : ''}
      onClick={() => link && platform.openLink(link)}
      c="chatbox-tertiary"
    >
      <Box w={20} h={20} className="flex-shrink-0 " c="chatbox-primary">
        {icon}
      </Box>
      <Text flex={1} size="md">
        {title}
      </Text>

      {right ? (
        right
      ) : (
        <>
          {value && (
            <Text size="md" c="chatbox-tertiary">
              {value}
            </Text>
          )}
          {link && <IconChevronRight size={20} className="!text-inherit" />}
        </>
      )}
    </Flex>
  )
}
