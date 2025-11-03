// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import {useDispatch} from 'react-redux';
import type {UserProfile} from '@mattermost/types/users';

import {openModal} from 'actions/views/modals';
import {ModalIdentifiers} from 'utils/constants';

import Avatar from 'components/widgets/users/avatar';
import UserSettingsModal from 'components/user_settings/modal';
import WithTooltip from 'components/with_tooltip';

interface Props {
    user: UserProfile | null;
}

const UserProfileButton: React.FC<Props> = ({user}) => {
    const dispatch = useDispatch();

    if (!user) {
        return null;
    }

    const handleClick = () => {
        dispatch(openModal({
            modalId: ModalIdentifiers.USER_SETTINGS,
            dialogType: UserSettingsModal,
            dialogProps: {
                isContentProductSettings: false,
            },
        }));
    };

    return (
        <div className='UserProfileButton'>
            <WithTooltip
                id='user-profile-tooltip'
                title={`${user.username} - Settings`}
            >
                <button
                    className='UserProfileButton__avatar'
                    onClick={handleClick}
                    aria-label='User settings'
                >
                    <Avatar
                        size='sm'
                        url={`/api/v4/users/${user.id}/image?_=${user.last_picture_update}`}
                        username={user.username}
                    />
                </button>
            </WithTooltip>
        </div>
    );
};

export default UserProfileButton;
