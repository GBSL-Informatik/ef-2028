import { Exam, ExamItem, py } from '@tdev-components/ExamEvaluation/model';

/** Struktur der Prüfung `docs/EF-Programmieren/100-Exams/01-jg28-exam.mdx` */

const commit = (id: string): ExamItem => ({ kind: 'text', id, label: 'Commit Nachricht' });

export const EXAM: Exam = {
    title: 'Prüfung Programmieren: Wiederholung und Tooling',
    tasks: [
        {
            title: 'Aufgabe 1',
            items: [],
            placeholder: 'Keine digitale Abgabe'
        },
        {
            title: 'Aufgabe 2',
            items: [
                {
                    kind: 'code',
                    id: '04fbfdee-f4e4-49d3-8b36-8575b1c49eb7',
                    lang: 'md',
                    liveCode: 'live_md',
                    docType: 'code',
                    title: 'probe.md',
                    versioned: true
                }
            ]
        },
        {
            title: 'Aufgabe 3.a',
            items: [
                py('0de7510b-f552-4253-a848-b02af0cefac9'),
                commit('d38eab57-db2e-40e3-b4c0-51d6aab8b1b7')
            ]
        },
        {
            title: 'Aufgabe 3.b',
            items: [
                py('d5af7c4f-aa03-4d41-8bc0-d29ab9e55f52'),
                commit('6ead9a15-8b2f-4e52-9830-ddbd5f1c88eb')
            ]
        },
        {
            title: 'Aufgabe 3.c',
            items: [
                py('d7625c35-e848-46b8-bb4a-2858a79e91b8'),
                commit('57d5095b-6c5e-48bc-902e-f4b62747b38d')
            ]
        },
        {
            title: 'Aufgabe 3.d',
            items: [
                py('3a3f2127-d6c8-46ed-afe1-f7a654f37ea6'),
                commit('55da09ca-8b34-4bfe-9763-196327789a79')
            ]
        },
        {
            title: 'Aufgabe 4.a',
            items: [py('54fedd10-a91c-46f7-b8eb-51f4ac46bfe2')]
        },
        {
            title: 'Aufgabe 4.b',
            items: [py('0851d96b-875c-4af9-afe3-f4eda5716209')]
        },
        {
            title: 'Aufgabe 4.c',
            items: [py('11da7fa6-3dda-44c2-8277-70d0ee258f01')]
        },
        {
            title: 'Aufgabe 5',
            items: [py('fd582889-5570-4d00-b84f-fb31f5c3db90')]
        },
        {
            title: 'Aufgabe 6',
            items: [py('f8a95788-ceb5-4324-b1a2-ef8def97db5e')]
        }
    ]
};
