// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React, {useState} from 'react';
import type {Team} from '@mattermost/types/teams';
import classNames from 'classnames';

import WithTooltip from 'components/with_tooltip';

interface Props {
    team: Team;
    isActive: boolean;
    onClick: () => void;
}

const OrganizationIcon: React.FC<Props> = ({team, isActive, onClick}) => {
    const [isHovered, setIsHovered] = useState(false);

    // Get the first letter of the team name
    const getInitial = (name: string): string => {
        return name.charAt(0).toUpperCase();
    };

    return (
        <WithTooltip
            id={`org-tooltip-${team.id}`}
            title={team.display_name}
        >
            <button
                className={classNames('OrganizationIcon', {
                    'OrganizationIcon--active': isActive,
                    'OrganizationIcon--hovered': isHovered,
                })}
                onClick={onClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                aria-label={`Switch to ${team.display_name}`}
                aria-current={isActive ? 'true' : 'false'}
            >
                <div className='OrganizationIcon__content'>
                    {getInitial(team.display_name)}
                </div>
            </button>
        </WithTooltip>
    );
};

export default OrganizationIcon;
