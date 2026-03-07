'use client'

import { ButtonHTMLAttributes, AnchorHTMLAttributes, MouseEventHandler } from 'react'
import Link from 'next/link'
import clsx from 'clsx'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

const baseStyle =
  'inline-flex items-center justify-center rounded-full border font-medium transition-colors duration-200 disabled:opacity-60 disabled:pointer-events-none'

const variantStyle: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-accent-600 text-white hover:bg-accent-700',
  secondary: 'border-accent-200 bg-white text-accent-700 hover:bg-accent-50',
  ghost: 'border-transparent bg-transparent text-slate-700 hover:bg-slate-100',
}

const sizeStyle: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm md:text-base',
  lg: 'h-12 px-6 text-base',
}

interface CommonProps {
  className?: string
  variant?: ButtonVariant
  size?: ButtonSize
}

interface LinkButtonProps extends CommonProps {
  href: string
  target?: string
  rel?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  children: React.ReactNode
}

interface NativeButtonProps extends CommonProps, ButtonHTMLAttributes<HTMLButtonElement> {
  href?: never
}

export function Button(props: NativeButtonProps | LinkButtonProps) {
  const className = clsx(
    baseStyle,
    variantStyle[props.variant || 'primary'],
    sizeStyle[props.size || 'md'],
    props.className
  )

  if (typeof (props as LinkButtonProps).href === 'string') {
    const { href, target, rel, onClick, children } = props as LinkButtonProps

    if (href.startsWith('http')) {
      const anchorProps: AnchorHTMLAttributes<HTMLAnchorElement> = {
        href,
        target,
        rel: rel || (target === '_blank' ? 'noopener noreferrer' : undefined),
        onClick,
        className,
      }
      return <a {...anchorProps}>{children}</a>
    }

    return (
      <Link href={href} className={className} onClick={onClick}>
        {children}
      </Link>
    )
  }

  const nativeProps = props as NativeButtonProps
  const { children, type = 'button', ...buttonProps } = nativeProps
  return (
    <button type={type} className={className} {...buttonProps}>
      {children}
    </button>
  )
}
