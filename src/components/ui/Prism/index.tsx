import * as React from 'react';

import classes from './Prism.module.css';

export type PrismProps = {
    /** Code to display. */
    children: React.ReactNode;
    /** Not supported on Mantine 9. Kept so code written for v7 still compiles. */
    copiedLabel?: string;
    /** Not supported on Mantine 9. Kept so code written for v7 still compiles. */
    copyLabel?: string;
    /** Code language, added as `data-language`. */
    language?: string;
    /** Not supported on Mantine 9. Kept so code written for v7 still compiles. */
    noCopy?: boolean;
    /** Not supported on Mantine 9. Kept so code written for v7 still compiles. */
    withLineNumbers?: boolean;
} & Omit<React.ComponentPropsWithoutRef<'pre'>, 'children'>;

/**
 * **Custom inca-ui component.** Mantine 9 has no Prism, so this is a plain code block
 * with the inca-ui monospace font. It keeps the v7 `Prism` import working.
 */
const Prism = ({ children, language, ...props }: PrismProps) => {
    return (
        <pre {...props}>
            <code className={classes.code} data-language={language}>
                {children}
            </code>
        </pre>
    );
};

export default Prism;
