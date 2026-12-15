/**
 * Struktur einer Prüfung für die Auswertung.
 * Die IDs müssen mit den IDs in der MDX-Datei der Prüfung übereinstimmen.
 * TaskStates werden für die Auswertung ignoriert.
 */

export type ExamItem =
    | {
          kind: 'code';
          id: string;
          /** sprache für das syntax highlighting, z.B. `py`, `md` */
          lang: string;
          /** live-code typ aus dem metastring, z.B. `live_py`, `live_md` */
          liveCode: string;
          /** document typ in der DB, siehe `persistedCodeType` in `markdownPluginConfigs.ts` */
          docType: 'script' | 'code' | 'pyodide_code';
          title?: string;
          versioned?: boolean;
      }
    /** Text-Antwort (`<Answer type="text" />` -> QuillV2) */
    | { kind: 'text'; id: string; label: string }
    /** einzeilige Antwort (`<Answer type="string" />`) */
    | { kind: 'string'; id: string; label: string }
    /**
     * individueller CMS-Text (`<CmsCode />`), z.B. Aufgabendaten pro Schüler:in.
     * Wird nur beim Bearbeiten der Musterlösung angezeigt, nicht in der Auswertung.
     */
    | { kind: 'cms'; id: string; label: string; lang: string };

export interface ExamTask {
    title: string;
    items: ExamItem[];
    /** Platzhalter-Text für Aufgaben ohne digitale Abgabe */
    placeholder?: string;
}

export interface Exam {
    title: string;
    tasks: ExamTask[];
}

/** ```py live_py versioned``` */
export const py = (id: string, title?: string): ExamItem => ({
    kind: 'code',
    id,
    lang: 'py',
    liveCode: 'live_py',
    docType: 'script',
    title,
    versioned: true
});

/** ```py live_pyo``` */
export const pyo = (id: string): ExamItem => ({
    kind: 'code',
    id,
    lang: 'py',
    liveCode: 'live_pyo',
    docType: 'pyodide_code'
});

export const cms = (id: string, label: string): ExamItem => ({ kind: 'cms', id, label, lang: 'python' });

export const docType = (item: ExamItem): string => {
    switch (item.kind) {
        case 'code':
            return item.docType;
        case 'text':
            return 'quill_v2';
        case 'string':
            return 'string';
        case 'cms':
            return 'cms_text';
    }
};

export const evaluatedItems = (task: ExamTask) => task.items.filter((item) => item.kind !== 'cms');

export const documentRootIds = (exam: Exam) => [
    ...new Set(exam.tasks.flatMap((task) => task.items.map((item) => item.id)))
];

/** document typen, die für die Auswertung benötigt werden (u.a. ohne `script_version`) */
export const neededDocTypes = (exam: Exam) =>
    new Set<string>(exam.tasks.flatMap((task) => evaluatedItems(task).map(docType)));

export const highlightLang = (lang: string) => (lang === 'py' ? 'python' : lang);
