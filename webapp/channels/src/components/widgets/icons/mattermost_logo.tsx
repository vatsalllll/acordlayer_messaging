// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import type {CSSProperties} from 'react';
import {useIntl} from 'react-intl';

export default function MattermostLogo(props: React.HTMLAttributes<HTMLSpanElement>) {
    const {formatMessage} = useIntl();
    return (
        <span {...props}>
            <svg
                version='1.1'
                x='0px'
                y='0px'
                viewBox='0 0 54 54'
                enableBackground='new 0 0 54 54'
                role='img'
                aria-label={formatMessage({id: 'generic_icons.mattermost', defaultMessage: 'Slack Logo'})}
            >
                <g>
                    {/* Slack Hash Symbol made with rounded squares */}
                    <rect x='6' y='6' width='18' height='18' rx='4.5' fill='#3E103F'/>
                    <rect x='30' y='6' width='18' height='18' rx='4.5' fill='#3E103F'/>
                    <rect x='6' y='30' width='18' height='18' rx='4.5' fill='#3E103F'/>
                    <rect x='30' y='30' width='18' height='18' rx='4.5' fill='#3E103F'/>
                    <rect x='18' y='18' width='18' height='18' rx='4.5' fill='currentColor'/>
                </g>
            </svg>
        </span>
    );
}

const style: CSSProperties = {
    fillRule: 'evenodd',
    clipRule: 'evenodd',
};
