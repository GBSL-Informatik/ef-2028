import { DocumentModelType } from '@tdev-api/document';
import { QuillV2Component } from '@tdev-components/documents/QuillV2';
import type QuillV2Model from '@tdev-models/documents/QuillV2';
import { ExamItem, highlightLang } from '@tdev-models/ExamEvaluation/Exam';
import CodeBlock from '@theme/CodeBlock';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import styles from '../styles.module.scss';

const Empty = () => <div className={clsx(styles.empty)}>— keine Abgabe —</div>;

const Labeled = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className={clsx(styles.text)}>
        <span className={clsx(styles.label)}>{label}</span>
        {children}
    </div>
);

const isEmptyQuill = (quillDoc: QuillV2Model) =>
    (quillDoc.delta?.ops ?? []).every((op) => typeof op.insert === 'string' && op.insert.trim().length === 0);

/** read-only Darstellung einer Abgabe */
const StaticItem = observer(({ item, doc }: { item: ExamItem; doc?: DocumentModelType }) => {
    if (!doc) {
        return <Empty />;
    }
    switch (item.kind) {
        case 'code': {
            const isCodeDoc = doc.type === 'script' || doc.type === 'code' || doc.type === 'pyodide_code';
            if (!isCodeDoc || doc.code.trim().length === 0) {
                return <Empty />;
            }
            return <CodeBlock language={highlightLang(item.lang)}>{doc.code}</CodeBlock>;
        }
        case 'text':
            return (
                <Labeled label={item.label}>
                    {doc.type === 'quill_v2' && !isEmptyQuill(doc) ? (
                        <QuillV2Component quillDoc={doc} id={item.id} readonly hideToolbar />
                    ) : (
                        <Empty />
                    )}
                </Labeled>
            );
        case 'string': {
            const text = doc.type === 'string' ? doc.text.trim() : '';
            return <Labeled label={item.label}>{text ? <span>{text}</span> : <Empty />}</Labeled>;
        }
        case 'cms':
            return null;
    }
});

export default StaticItem;
