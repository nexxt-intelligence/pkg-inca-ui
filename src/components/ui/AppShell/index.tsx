import {
    Avatar,
    Box,
    Burger,
    Group,
    AppShell as MantineAppShell,
    AppShellProps as MantineAppShellProps,
    NavLinkProps as MantineNavLinkProps,
    TextInput as MantineTextInput,
    Navbar,
    NavLink,
    Stack,
    Title
} from '@mantine/core';
import { useEffect, useRef, useState } from 'react';

import { type StrictProps } from '../../../types/props';
import { cx } from '../../../utils/cx';
import Footer from '../Footer';
import Icon from '../Icon';
import Text from '../Text';
import classes from './AppShell.module.css';

const STATIC_STORAGE_URL =
    'https://nexxt-inca-storage.s3.us-east-2.amazonaws.com';

const defaultLogoIcon = (
    <img
        height="30"
        src={`${STATIC_STORAGE_URL}/img/inca_blue_favicon.png`}
        width="30"
    />
);

const defaultLogoFull = (
    <>
        <img
            height="26"
            src={`${STATIC_STORAGE_URL}/img/inca_blue_favicon.png`}
            width="26"
        />
        <img
            height="32"
            src={`${STATIC_STORAGE_URL}/img/inca_logo_text.png`}
            width="76"
        />
    </>
);

export interface AppShellProps extends StrictProps<MantineAppShellProps> {
    /** URL of the active nav link (highlighted). */
    activeLink: string;
    /** Pinned full-width to the top of the window, above the navbar and the page header, e.g. an `AnnouncementBar`. */
    announcement?: React.ReactNode;
    /** Content shown next to the subtitle. */
    headerBadge?: React.ReactNode;
    /** Content shown under the title row. */
    headerBottomContent?: React.ReactNode;
    /** Content shown on the right of the title row (e.g. actions). */
    headerRightContent?: React.ReactNode;
    /** Small uppercase text above the title. */
    headerSubtitle?: string;
    /** Page title. */
    headerTitle?: string; // TODO: revert back to required
    /** Content shown right after the title. */
    headerTitleAddon?: React.ReactNode;
    /** Keeps the header visible while scrolling. */
    isFixedHeader?: boolean;
    /** Focuses the editable title, e.g. right after creating something, so the cursor is already in it. Needs `onHeaderTitleChange`. */
    isHeaderTitleEditing?: boolean;
    /** Switches to the mobile layout (top bar with burger menu). */
    isMobile: boolean;
    /** Whether the left navbar is shown. */
    isNavbarOpen: boolean;
    /** Full logo shown in the mobile header. Use for white-labeling. */
    logoFull?: React.ReactNode;
    /** Small logo shown at the top of the navbar. Use for white-labeling. */
    logoIcon?: React.ReactNode;
    /** URL opened from the profile nav link. */
    manageProfileUrl?: string;
    /** Main nav links shown in the navbar. */
    navLinkItems: NavLinkItem[];
    /** Makes the title editable, like the question name editor: an input that looks like the title and is underlined on hover and while editing. Enter or clicking outside saves, Escape cancels. Called with the trimmed title when it changed. */
    onHeaderTitleChange?: (title: string) => void;
    /** Called with true when the editable title gets focus and false when it loses it. Use with `isHeaderTitleEditing`. */
    onHeaderTitleEditingChange?: (isEditing: boolean) => void;
    /** Called with the URL when a nav link is clicked. */
    setActiveLink: (url: string) => void;
    /** Shows the Privacy / Terms footer. */
    showFooter?: boolean;
    /** Called when the Logout nav link is clicked. */
    signOut: () => void;
    /** Called when the mobile burger menu is clicked. */
    toggleNavbar: () => void;
    /** Shown as the label of the profile nav link. */
    userFirstName?: string;
    /** Used with `userFirstName` for the profile avatar's initials when there's no picture. */
    userLastName?: string;
    /** Image URL for the profile nav link. */
    userProfilePicture?: string;
}

export interface NavLinkItem extends StrictProps<MantineNavLinkProps> {
    /** Status icon shown on top of the nav icon. */
    healthIcon?: React.ReactNode;
    /** Called when the link is clicked. Takes priority over `url`. */
    onClick?: () => void;
    /** Path this link navigates to. */
    url?: string;
}

/**
 * Page layout used by every inca app: left navbar, page header and footer. Built on Mantine [AppShell](https://v6.mantine.dev/core/app-shell/).
 */
const AppShell = ({ ...props }: AppShellProps) => {
    const {
        activeLink,
        announcement,
        children,
        headerBadge,
        headerBottomContent,
        headerRightContent,
        headerSubtitle,
        headerTitle,
        headerTitleAddon,
        isFixedHeader = false,
        isHeaderTitleEditing,
        isMobile,
        isNavbarOpen,
        logoFull = defaultLogoFull,
        logoIcon = defaultLogoIcon,
        manageProfileUrl,
        navLinkItems,
        onHeaderTitleChange,
        onHeaderTitleEditingChange,
        setActiveLink,
        showFooter = true,
        signOut,
        toggleNavbar,
        userFirstName,
        userLastName,
        userProfilePicture,
        ...mantineAppShellProps
    } = props;

    // The announcement is fixed at the top, so the navbar and the page move down by its height.
    // It can wrap or render nothing, so measure it instead of assuming a height.
    const announcementRef = useRef<HTMLDivElement>(null);
    const [announcementHeight, setAnnouncementHeight] = useState(0);
    useEffect(() => {
        const element = announcementRef.current;
        if (!element) return;
        const observer = new ResizeObserver(() =>
            setAnnouncementHeight(element.offsetHeight)
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    // Editable title: an input that looks like the title, like the question name editor
    const titleInputRef = useRef<HTMLInputElement>(null);
    // What the user typed; null until they type, so the input shows the title
    const [titleDraft, setTitleDraft] = useState<null | string>(null);
    const cancelTitleEditRef = useRef(false);
    const titleValue = titleDraft ?? headerTitle ?? '';

    // The app can put the cursor in the title, e.g. right after creating something
    useEffect(() => {
        if (isHeaderTitleEditing) titleInputRef.current?.focus();
    }, [isHeaderTitleEditing]);

    // Enter and Escape blur the input too, so every edit ends here once
    const finishTitleEdit = () => {
        const title = titleValue.trim();
        if (!cancelTitleEditRef.current && title && title !== headerTitle) {
            onHeaderTitleChange?.(title);
        }
        cancelTitleEditRef.current = false;
        setTitleDraft(null);
        onHeaderTitleEditingChange?.(false);
    };

    const navLinkBottomItems = [
        (userFirstName || userProfilePicture) && {
            // Falls back to initials when there's no picture or it fails to load
            icon: (
                <Avatar
                    classNames={{
                        placeholder: classes.navAvatarPlaceholder,
                        root: classes.navAvatar
                    }}
                    radius="xl"
                    size={20}
                    src={userProfilePicture || null}
                    variant="outline"
                >
                    {`${userFirstName?.[0] ?? ''}${
                        userLastName?.[0] ?? ''
                    }`.toUpperCase()}
                </Avatar>
            ),
            label: userFirstName ? userFirstName : 'Profile',
            onClick: () => setActiveLink(manageProfileUrl || '/manage-profile')
        },
        {
            icon: <Icon size="md" type="IconLogout" />,
            label: 'Logout',
            onClick: signOut
        }
    ].filter(Boolean) as NavLinkItem[];

    const renderNavLinks = (item: NavLinkItem[]) => {
        return item.map(
            ({ disabled, healthIcon, icon, label, onClick, url }) => (
                <NavLink
                    active={url ? activeLink === url.split('?')[0] : undefined}
                    classNames={{
                        body: classes.navLinkBody,
                        icon: classes.navLinkIcon,
                        label: classes.navLinkLabel,
                        root: classes.navLinkRoot
                    }}
                    disabled={disabled}
                    icon={
                        healthIcon ? (
                            <>
                                {healthIcon}
                                {icon}
                            </>
                        ) : (
                            icon
                        )
                    }
                    key={String(label)}
                    label={label}
                    onClick={() => {
                        if (onClick) {
                            onClick();
                        } else if (url) {
                            setActiveLink(url.split('?')[0]);
                        }
                    }}
                />
            )
        );
    };

    return (
        <MantineAppShell
            classNames={{
                main: classes.main,
                root: classes.root
            }}
            data-fixed={isFixedHeader}
            data-mobile={isMobile}
            footer={showFooter ? <Footer /> : undefined}
            layout={!isMobile ? 'alt' : 'default'}
            navbar={
                <Navbar
                    className={cx(
                        classes.navbar,
                        !isNavbarOpen && classes.hidden
                    )}
                    height={'auto'}
                    width={{ base: 85 }}
                >
                    <Navbar.Section>
                        <div
                            className={cx(
                                classes.iconLogo,
                                isMobile && classes.hidden
                            )}
                        >
                            {logoIcon}
                        </div>
                    </Navbar.Section>
                    <Navbar.Section grow>
                        {renderNavLinks(navLinkItems)}
                    </Navbar.Section>
                    <Navbar.Section>
                        {renderNavLinks(navLinkBottomItems)}
                    </Navbar.Section>
                </Navbar>
            }
            navbarOffsetBreakpoint={isNavbarOpen ? '' : 'md'}
            style={
                {
                    '--announcement-height': `${announcementHeight}px`
                } as React.CSSProperties
            }
            {...mantineAppShellProps}
        >
            <div className={classes.announcement} ref={announcementRef}>
                {announcement}
            </div>
            <header className={headerTitle ? classes.header : undefined}>
                <Stack spacing={0}>
                    {isMobile && (
                        <div className={classes.mobileHeader}>
                            <Burger
                                className={classes.burger}
                                onClick={toggleNavbar}
                                opened={isNavbarOpen}
                                size="sm"
                            />
                            <span className={classes.fullLogo}>{logoFull}</span>
                        </div>
                    )}
                    <Stack className={classes.headerContent} spacing={0}>
                        <Group spacing="sm">
                            <Text
                                className={classes.subtitle}
                                fw={600}
                                size="md"
                                tt="uppercase"
                            >
                                {headerSubtitle}
                            </Text>
                            {headerBadge}
                        </Group>
                        <Group position="apart">
                            <Group spacing="xs">
                                {onHeaderTitleChange ? (
                                    <MantineTextInput
                                        aria-label="Title"
                                        classNames={{
                                            input: classes.titleInput
                                        }}
                                        onBlur={finishTitleEdit}
                                        onChange={(
                                            event: React.ChangeEvent<HTMLInputElement>
                                        ) =>
                                            setTitleDraft(
                                                event.currentTarget.value
                                            )
                                        }
                                        onFocus={(
                                            event: React.FocusEvent<HTMLInputElement>
                                        ) => {
                                            event.currentTarget.select();
                                            onHeaderTitleEditingChange?.(true);
                                        }}
                                        onKeyDown={(
                                            event: React.KeyboardEvent<HTMLInputElement>
                                        ) => {
                                            if (event.key === 'Escape') {
                                                cancelTitleEditRef.current =
                                                    true;
                                            }
                                            if (
                                                event.key === 'Enter' ||
                                                event.key === 'Escape'
                                            ) {
                                                event.currentTarget.blur();
                                            }
                                        }}
                                        ref={titleInputRef}
                                        // Fits the text, so it reads like the title
                                        styles={{
                                            input: {
                                                width: `${
                                                    titleValue.length + 1
                                                }ch`
                                            }
                                        }}
                                        value={titleValue}
                                        variant="unstyled"
                                    />
                                ) : (
                                    <Title className={classes.title} size="h2">
                                        {headerTitle}
                                    </Title>
                                )}
                                {headerTitleAddon}
                            </Group>
                            <Group spacing="sm">{headerRightContent}</Group>
                        </Group>
                        {headerBottomContent}
                    </Stack>
                </Stack>
            </header>
            <Box className={classes.mainContent}>{children}</Box>
        </MantineAppShell>
    );
};

export default AppShell;
