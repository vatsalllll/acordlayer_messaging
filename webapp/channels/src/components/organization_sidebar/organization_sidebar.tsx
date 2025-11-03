// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import classNames from 'classnames';
import React, {useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {useHistory, useLocation} from 'react-router-dom';

import type {Team} from '@mattermost/types/teams';

import {getCurrentTeam, getMyTeams} from 'mattermost-redux/selectors/entities/teams';
import {getCurrentUser} from 'mattermost-redux/selectors/entities/users';
import {openModal} from 'actions/views/modals';
import {ModalIdentifiers} from 'utils/constants';

import MoreDirectChannels from 'components/more_direct_channels';

import OrganizationIcon from './organization_icon';
import NavigationIcon from './navigation_icon';
import UserProfileButton from './user_profile_button';

import './organization_sidebar.scss';

export type NavigationView = 'home' | 'dms' | 'activity' | 'files' | 'more' | null;

const OrganizationSidebar: React.FC = () => {
    const history = useHistory();
    const location = useLocation();
    const dispatch = useDispatch();
    const currentTeam = useSelector(getCurrentTeam);
    const teams = useSelector(getMyTeams);
    const currentUser = useSelector(getCurrentUser);
    const [activeView, setActiveView] = useState<NavigationView>('home');

    const handleTeamClick = (team: Team) => {
        if (currentTeam?.id !== team.id) {
            history.push(`/${team.name}`);
        }
    };

    const handleAddOrganization = () => {
        history.push('/create_team');
    };

    const handleNavigationClick = (view: NavigationView) => {
        setActiveView(view);
        // Navigate to the appropriate route based on the view
        if (currentTeam) {
            switch (view) {
            case 'home':
                history.push(`/${currentTeam.name}/channels/town-square`);
                break;
            case 'dms':
                // Open direct messages modal to browse/start DMs
                dispatch(openModal({
                    modalId: ModalIdentifiers.CREATE_DM_CHANNEL,
                    dialogType: MoreDirectChannels,
                }));
                break;
            case 'activity':
                history.push(`/${currentTeam.name}/threads`);
                break;
            case 'files':
                // Files view doesn't have a dedicated route, could open a modal or stay on current page
                break;
            case 'more':
                // More view for additional options
                break;
            }
        }
    };

    // Always show the sidebar, even with no teams
    if (!currentUser) {
        return null;
    }

    return (
        <div className='OrganizationSidebar'>
            <div className='OrganizationSidebar__organizations'>
                {teams && teams.map((team) => (
                    <OrganizationIcon
                        key={team.id}
                        team={team}
                        isActive={currentTeam?.id === team.id}
                        onClick={() => handleTeamClick(team)}
                    />
                ))}
            </div>
            
            <div className='OrganizationSidebar__divider'/>
            
            <div className='OrganizationSidebar__navigation'>
                <NavigationIcon
                    icon={<i className='icon icon-home-variant-outline'/>}
                    label='Home'
                    isActive={activeView === 'home'}
                    onClick={() => handleNavigationClick('home')}
                />
                <NavigationIcon
                    icon={<i className='icon icon-message-text-outline'/>}
                    label='DMs'
                    isActive={activeView === 'dms'}
                    onClick={() => handleNavigationClick('dms')}
                />
                <NavigationIcon
                    icon={<i className='icon icon-bell-outline'/>}
                    label='Activity'
                    isActive={activeView === 'activity'}
                    onClick={() => handleNavigationClick('activity')}
                />
                <NavigationIcon
                    icon={<i className='icon icon-dots-horizontal'/>}
                    label='More'
                    isActive={activeView === 'more'}
                    onClick={() => handleNavigationClick('more')}
                />
            </div>

            <div className='OrganizationSidebar__footer'>
                <button
                    className='OrganizationSidebar__add-button'
                    onClick={handleAddOrganization}
                    aria-label='Add organization'
                >
                    <i className='icon icon-plus'/>
                </button>
                <UserProfileButton user={currentUser}/>
            </div>
        </div>
    );
};

export default OrganizationSidebar;
