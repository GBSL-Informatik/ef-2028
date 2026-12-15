import Answer from '@tdev-components/Answer';
import CmsCode from '@tdev-components/documents/CmsText/Code';
import { ExamItem } from '@tdev-models/ExamEvaluation/Exam';
import CodeBlock from '@theme/CodeBlock';

const EditableItem = ({ item }: { item: ExamItem }) => {
    switch (item.kind) {
        case 'code':
            return (
                <CodeBlock
                    className={`language-${item.lang}`}
                    metastring={`${item.liveCode} id=${item.id}${item.versioned ? ' versioned' : ''}`}
                    title={item.title}
                >
                    {''}
                </CodeBlock>
            );
        case 'text':
            return <Answer type="text" id={item.id} placeholder={item.label} hideToolbar />;
        case 'string':
            return <Answer type="string" id={item.id} label={item.label} />;
        case 'cms':
            return (
                <>
                    <p>{item.label}:</p>
                    <CmsCode
                        id={item.id}
                        codeBlockProps={{ language: item.lang, children: '' }}
                        showActions
                    />
                </>
            );
    }
};

export default EditableItem;
