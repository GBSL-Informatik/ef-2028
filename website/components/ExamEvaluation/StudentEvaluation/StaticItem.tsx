import { DocumentModelType } from '@tdev-api/document';
import { QuillV2Component } from '@tdev-components/documents/QuillV2';
import type iCode from '@tdev-models/documents/iCode';
import type QuillV2Model from '@tdev-models/documents/QuillV2';
import type StringModel from '@tdev-models/documents/String';
import CodeBlock from '@theme/CodeBlock';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import { ExamItem, highlightLang } from '../model';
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
            const code = (doc as unknown as iCode<any>).code ?? '';
            if (code.trim().length === 0) {
                return <Empty />;
            }
            return <CodeBlock language={highlightLang(item.lang)}>{code}</CodeBlock>;
        }
        case 'text': {
            const quillDoc = doc as unknown as QuillV2Model;
            return (
                <Labeled label={item.label}>
                    {isEmptyQuill(quillDoc) ? (
                        <Empty />
                    ) : (
                        <QuillV2Component quillDoc={quillDoc} id={item.id} readonly hideToolbar />
                    )}
                </Labeled>
            );
        }
        case 'string': {
            const text = (doc as unknown as StringModel).text.trim();
            return <Labeled label={item.label}>{text ? <span>{text}</span> : <Empty />}</Labeled>;
        }
        case 'cms':
            return null;
    }
});

export default StaticItem;
