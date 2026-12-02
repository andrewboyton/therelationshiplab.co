import React from 'react';
import { Helmet } from 'react-helmet';

/**
 * JsonLd — renders schema.org structured data. Pass a single object or an
 * array of objects (e.g. Organization + Service + FAQPage on one page).
 */
export default function JsonLd({ data }) {
    const nodes = Array.isArray(data) ? data : [data];
    return (
        <Helmet>
            {nodes.map((node, i) => (
                <script type="application/ld+json" key={i}>
                    {JSON.stringify(node)}
                </script>
            ))}
        </Helmet>
    );
}
