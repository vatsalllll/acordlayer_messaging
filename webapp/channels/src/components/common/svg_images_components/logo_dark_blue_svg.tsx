// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import styled from 'styled-components';

type Props = {
    width?: number;
    height?: number;
    className?: string;
}

const Svg = styled.svg.attrs({
    version: '1.1',
    xmlns: 'http://www.w3.org/2000/svg',
    xmlnsXlink: 'http://www.w3.org/1999/xlink',
})``;

export default (props: Props) => (
    <Svg
        className={props.className}
        width={props.width ? props.width.toString() : '140'}
        height={props.height ? props.height.toString() : '40'}
        viewBox='0 0 240 60'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
    >
        {/* Slack Logo */}
        <g transform="translate(10, 10)">
            {/* Slack hashtag symbol */}
            <rect x="0" y="14" width="6" height="18" rx="3" fill="#FFFFFF"/>
            <rect x="22" y="14" width="6" height="18" rx="3" fill="#FFFFFF"/>
            <rect x="14" y="0" width="18" height="6" rx="3" fill="#FFFFFF"/>
            <rect x="14" y="22" width="18" height="6" rx="3" fill="#FFFFFF"/>
            <rect x="8" y="14" width="6" height="6" rx="1" fill="#3E103F"/>
            <rect x="14" y="8" width="6" height="6" rx="1" fill="#3E103F"/>
            <rect x="20" y="14" width="6" height="6" rx="1" fill="#3E103F"/>
            <rect x="14" y="20" width="6" height="6" rx="1" fill="#3E103F"/>
        </g>
        
        {/* "slack" text in white */}
        <text x="55" y="35" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="bold" fill="#FFFFFF">
            slack
        </text>
    </Svg>
);


