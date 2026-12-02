import type { Metadata } from 'next';
// import { Roboto } from 'next/font/google';
import Link from 'next/link';

import '@/style/global.css';
import style from '@/style/layout.main.module.css';
import IntlWrapper from '@/components/IntlWrapper';

import StoreProvider from '@/components/StoreProvider';

import { Providers } from '@/components/themesProviders';

import { cookies } from 'next/headers';

import ManifestLayout from './manifestLayout';

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const cookiesStore = await cookies();

    const themeColor = cookiesStore.get('theme')?.value;

    return (
        <html lang="ru" suppressHydrationWarning className={style.htmlStyle}>
            <head>
                <meta name="google" content="notranslate" />
                <meta name="apple-mobile-web-app-title" content="Обмен файлами" />
                <link
                    href="https://fonts.googleapis.com/css?family=Google+Sans:regular,500,600,700,italic,500italic,600italic,700italic"
                    rel="stylesheet"
                />

                {themeColor == 'light' ? (
                    <meta name="theme-color" content="#ffffff" />
                ) : (
                    <meta name="theme-color" content="#000000" />
                )}

                <ManifestLayout />

                {/* <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
                <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" /> */}
            </head>
            {/* <body className={robotoSans.className}> */}
            <body className={style.bodyStyle}>
                <StoreProvider>
                    <IntlWrapper>
                        <div className={style.contenire}>
                            <div className={style.content}>
                                <Providers>{children}</Providers>
                            </div>
                        </div>
                    </IntlWrapper>
                </StoreProvider>
            </body>
        </html>
    );
}
