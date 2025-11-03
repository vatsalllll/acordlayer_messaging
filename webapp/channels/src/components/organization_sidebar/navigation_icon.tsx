// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import classNames from 'classnames';

import WithTooltip from 'components/with_tooltip';

interface Props {
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}

const NavigationIcon: React.FC<Props> = ({icon, label, isActive, onClick}) => {
    return (
        <button
            className={classNames('navigation-icon', {
                'navigation-icon--active': isActive,
            })}
            onClick={onClick}
            aria-label={label}
        >
            <div className='navigation-icon__icon'>
                {icon}
            </div>
            <span className='navigation-icon__label'>
                {label}
            </span>
        </button>
    );
};

export default NavigationIcon;
