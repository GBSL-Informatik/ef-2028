// The ids must match the ids in the exam's MDX file. TaskStates are not evaluated.

export type ExamItem =
    | {
          kind: 'code';
          id: string;
          /** syntax highlighting, e.g. `py`, `md` */
          lang: string;
          /** from the metastring, e.g. `live_py`, `live_md` */
          liveCode: string;
          /** see `persistedCodeType` in `markdownPluginConfigs.ts` */
          docType: 'script' | 'code' | 'pyodide_code';
          title?: string;
          versioned?: boolean;
      }
    /** `<Answer type="text" />`, stored as `quill_v2` */
    | { kind: 'text'; id: string; label: string }
    /** `<Answer type="string" />` */
    | { kind: 'string'; id: string; label: string }
    /** `<CmsCode />`, only shown when editing the model solution, not in the evaluation */
    | { kind: 'cms'; id: string; label: string; lang: string };

export interface ExamTask {
    title: string;
    items: ExamItem[];
    /** for tasks without a digital submission */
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

/** e.g. without `script_version` */
export const neededDocTypes = (exam: Exam) =>
    new Set<string>(exam.tasks.flatMap((task) => evaluatedItems(task).map(docType)));

export const highlightLang = (lang: string) => (lang === 'py' ? 'python' : lang);
