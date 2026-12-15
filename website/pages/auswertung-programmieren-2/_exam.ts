import { cms, Exam, ExamItem, ExamTask, py, pyo } from '@tdev-components/ExamEvaluation/model';

/** Struktur der Prüfung `docs/EF-Programmieren/100-Exams/03-jg28-exam2.mdx` */

const subtask = (id: string): ExamItem => ({ kind: 'string', id, label: 'Teilaufgabe' });

/** Aufgabe 2, Arbeitsschritte 2-7: die Schüler:in gibt an, welche Teilaufgabe sie bearbeitet hat */
const workStep = (step: number, subtaskId: string, codeId: string): ExamTask => ({
    title: `Aufgabe 2: Arbeitsschritt ${step}`,
    items: [subtask(subtaskId), pyo(codeId)]
});

export const EXAM: Exam = {
    title: 'Prüfung Programmieren 2',
    tasks: [
        {
            title: 'Aufgabe 1.1.a',
            items: [
                cms('97fe5f6b-ffaa-4a73-a070-353e076d252b', 'Aufgabenstellung 1.1.a'),
                py('572fc6b7-3121-43e0-a3a3-02dcc6a1a28c', 'names-1.py')
            ]
        },
        {
            title: 'Aufgabe 1.1.b',
            items: [
                cms('812fa9ed-2c5a-4661-a0ef-d4f6d6fedfd6', 'Aufgabenstellung 1.1.b'),
                py('8d058421-d320-46f0-b46b-a0ea84c7858c', 'names-2.py')
            ]
        },
        {
            title: 'Aufgabe 1.2.a',
            items: [
                cms('88910fdb-ce8d-4d10-9ce8-5a80da6141da', 'Aufgabenstellung 1.2'),
                py('09b540ca-6b79-498c-bb28-2afd8a19b364')
            ]
        },
        {
            title: 'Aufgabe 1.2.b',
            items: [
                cms('96f07f34-914f-4408-a586-f54c8c1d070b', 'Aufgabenstellung 1.2.b'),
                py('7d60f02c-f576-4a80-ba25-16075a15ed11')
            ]
        },
        {
            title: 'Aufgabe 1.2.c',
            items: [py('d674f462-01b3-4975-a33e-e571bc66495e')]
        },
        {
            title: 'Aufgabe 2: Arbeitsschritt 1 (Teilaufgabe a)',
            items: [
                cms('6083481f-4c00-443c-bd0c-0e13b165ddab', 'Aufgabenstellung 2'),
                cms('b3b708ca-2685-4c8a-b972-0fda9bf1cac3', 'Lösung Teilaufgabe a (auf Anfrage)'),
                pyo('0483a3e6-8134-4e1d-b6c9-34a4c0747c0d')
            ]
        },
        workStep(2, '330d1433-09fa-4ccc-9fd5-06b190817924', '717098be-7749-4e2a-a130-a2897901d0f9'),
        workStep(3, 'd34c8031-9fc5-4669-ba30-dd9b69a4c84c', 'c0a64f53-c1be-4037-8d79-a6cb85cf67c6'),
        workStep(4, 'a59740f1-4509-4177-8933-34285fd483da', '953243f6-3757-48cc-a3a9-b8359b91fea6'),
        workStep(5, '40d94057-5e0f-4925-a6d7-24ec519258f1', 'eef35de0-9855-4534-a46c-609912adbea1'),
        workStep(6, '9d8bdbb2-644f-4441-acfa-86eab342f892', '3f532f4d-8281-466a-bf1c-0bf84662ece4'),
        workStep(7, 'e1cf7b7a-23c8-4f70-aee0-3ed9b7f34259', 'bcbc6284-ca97-45db-97cd-21ca553e1e4a')
    ]
};
