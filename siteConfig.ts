// This file is never changed by teaching-dev.
// Use it to override or extend your app configuration.

import { mdiSourceCommit } from '@mdi/js';
import type { PluginOptions as PyodidePluginOptions } from '@tdev/pyodide-code/plugin';
import type { SiteConfigProvider } from '@tdev/siteConfig/siteConfig';
import path from 'node:path';
import { themes as prismThemes } from 'prism-react-renderer';
import type { Pluggable } from 'unified';
import { githubCmsConfig } from './packages/hfr/github-cms/plugin';
import {
    codeAsAttributePluginConfig,
    recommendedBeforeDefaultRemarkPlugins,
    recommendedRehypePlugins,
    recommendedRemarkPlugins
} from './src/siteConfig/markdownPluginConfigs';
import {
    accountSwitcher,
    loginProfileButton,
    personalSpaceOverlay,
    requestTarget,
    taskStateOverview
} from './src/siteConfig/navbarItems';
import { brythonCodePluginConfig, yamlLoaderPluginConfig } from './src/siteConfig/pluginConfigs';

const RemarkPlugins: Pluggable[] = [
    ...recommendedRemarkPlugins.filter((p) => p !== codeAsAttributePluginConfig),
    [
        codeAsAttributePluginConfig[0],
        {
            ...codeAsAttributePluginConfig[1],
            components: [
                ...(
                    codeAsAttributePluginConfig[1] as {
                        components: { name: string; attributeName: string }[];
                    }
                ).components,
                {
                    name: 'DiffViewer',
                    attributeName: 'diffs',
                    processMultiple: true
                }
            ]
        }
    ]
];

const GIT_COMMIT_SHA = process.env.GITHUB_SHA || Math.random().toString(36).substring(7);
const getSiteConfig: SiteConfigProvider = () => {
    const cmsConfig = githubCmsConfig({
        pages: {},
        remarkPlugins: RemarkPlugins,
        rehypePlugins: recommendedRehypePlugins,
        beforeDefaultRemarkPlugins: recommendedBeforeDefaultRemarkPlugins,
        devOnly: true
    });
    return {
        title: 'Informatik',
        tagline: 'Gymnasium Biel-Seeland',
        url: 'https://efi.gbsl.website',
        gitHub: {
            orgName: 'gbsl-informatik',
            projectName: 'ef-2028'
        },
        siteStyles: ['website/css/custom.scss'],
        socialCard: 'img/social-card.jpg',
        logo: 'img/logo.svg',
        personalSpaceDocRootId: 'e1097f86-c945-4c06-81cd-bb52c8811cb8',
        navbarItems: [
            taskStateOverview,
            accountSwitcher,
            requestTarget,
            personalSpaceOverlay,
            loginProfileButton,
            ...cmsConfig.navbarItems
        ],
        showEditThisPage: 'teachers',
        showEditThisPageOptions: ['github', 'github-dev', 'cms'],
        editThisPageCmsUrl: 'https://teaching-dev.gbsl.website/cms',
        editThisPageCmsNewTab: true,
        tdevConfig: {
            taskStateOverview: {
                hideTeachers: true
            },
            excalidraw: {
                excalidoc: true
            },
            loggedOutOverlay: {
                disable: process.env.NODE_ENV !== 'production'
            }
        },
        footer: {
            links: [
                {
                    title: 'Tools',
                    items: [
                        {
                            label: 'VS Code',
                            to: 'https://code.visualstudio.com/'
                        },
                        {
                            label: 'Python',
                            to: 'https://www.python.org/'
                        },
                        {
                            label: 'Excalidraw',
                            to: '/excalidraw'
                        }
                    ]
                }
            ],
            copyright: `<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de">
                            <div style="display: flex; flex-direction: column; align-items: center;">
                              <img style="height: 1.6em" src="/img/by-nc-sa.eu.svg" alt="CC-BY-NC-SA">
                              <div>
                                Text und Bilder von brr und hfr, Ausnahmen sind gekennzeichnet. 
                              </div>
                            </div>
                          </a>
                          <a 
                            class="badge badge--primary"
                            style="margin-top: 0.5rem;"
                            href="https://github.com/gbsl-informatik/ef-2028/commits/${GIT_COMMIT_SHA}"
                          >
                              <svg viewBox="0 0 24 24" role="presentation" style="width: 0.9rem; height: 0.9rem; transform: translateY(15%) rotate(90deg); transform-origin: center center;"><path d="${mdiSourceCommit}" style="fill: currentcolor;"></path></svg> ${GIT_COMMIT_SHA.substring(0, 7)}
                          </a>`
        },
        themeConfig: {
            docs: {
                sidebar: {
                    hideable: true
                }
            },
            prism: {
                theme: prismThemes.github,
                darkTheme: prismThemes.dracula,
                additionalLanguages: ['bash', 'typescript', 'json', 'python', 'armasm']
            }
        },
        scripts: [
            {
                src: 'https://umami.gbsl.website/tell-me.js',
                ['data-website-id']: process.env.UMAMI_ID,
                ['data-domains']: 'efi.gbsl.website',
                async: true,
                defer: true
            }
        ],
        plugins: [
            brythonCodePluginConfig(),
            [
                require.resolve('@tdev/pyodide-code/plugin'),
                {
                    extensions: [
                        path.join(__dirname, 'website/pyodide/clock'),
                        path.join(__dirname, 'website/pyodide/cookie-klicker'),
                        path.join(__dirname, 'website/pyodide/icon-game'),
                        path.join(__dirname, 'website/pyodide/grid')
                    ]
                } satisfies PyodidePluginOptions
            ],
            yamlLoaderPluginConfig,
            ...cmsConfig.plugins
        ],
        docs: {
            lastVersion: 'current',
            routeBasePath: '/',
            exclude: process.env.NODE_ENV === 'production' ? ['tdev/**'] : [],
            showLastUpdateTime: true,
            includeCurrentVersion: true,
            sidebarCollapsible: true,
            remarkPlugins: RemarkPlugins
        },
        blog: {},
        dynamicRoutes: cmsConfig.dynamicRoutes,
        apiDocumentProviders: [
            require.resolve('@tdev/netpbm-graphic/register'),
            require.resolve('@tdev/text-message/register'),
            require.resolve('@tdev/pyodide-code/register'),
            require.resolve('@tdev/brython-code/register'),
            require.resolve('@tdev/webserial/register'),
            require.resolve('@tdev/page-read-check/register'),
            ...cmsConfig.apiDocumentProviders
        ]
    };
};

export default getSiteConfig;
