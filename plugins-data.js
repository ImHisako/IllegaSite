// Credits and source paths are pinned to this revision of ImHisako/Illegalcord.
const pluginCatalog = {
    "revision": "433c5d4a88ab69a5912e45d2d58ed4ad498058df",
    "collections": [
        {
            "id": "vencord",
            "name": "Vencord",
            "directory": "plugins",
            "entries": [
                {
                    "name": "AccountPanelServerProfile",
                    "description": "Opens your profile for the current server from the account panel.",
                    "authors": ["Nuckyz", "Relitrix"],
                    "source": "accountPanelServerProfile/index.tsx"
                },
                {
                    "name": "AddAttachments",
                    "description": "Adds an attachment picker when you edit a previously sent message.",
                    "authors": ["Lumap"],
                    "source": "addAttachments/index.tsx"
                },
                {
                    "name": "AlwaysAnimate",
                    "description": "Keeps animated Discord elements playing between interactions.",
                    "authors": ["Fiery"],
                    "source": "alwaysAnimate/index.ts"
                },
                {
                    "name": "AlwaysExpandRoles",
                    "description": "Shows the full list of roles when you open a profile preview.",
                    "authors": ["Chloe"],
                    "source": "alwaysExpandRoles/index.ts"
                },
                {
                    "name": "AlwaysTrust",
                    "description": "Suppresses client warnings about untrusted links and suspicious files.",
                    "authors": ["zt", "trey"]
                },
                {
                    "name": "AnonymiseFileNames",
                    "description": "Replaces the original names of files you upload.",
                    "authors": ["fawn"],
                    "source": "anonymiseFileNames/index.tsx"
                },
                {
                    "name": "AutoDNDWhilePlaying",
                    "description": "Sets your chosen presence status when a game starts.",
                    "authors": ["thororen"],
                    "source": "autoDndWhilePlaying.discordDesktop/index.ts"
                },
                {
                    "name": "BadgeAPI",
                    "description": "Lets other plugins add badges to user profiles.",
                    "authors": ["Megumin", "V", "sunnie", "kaxtusik"],
                    "source": "_api/badges/index.tsx"
                },
                {
                    "name": "BetterFolders",
                    "description": "Moves server folders into a dedicated sidebar with extra folder controls.",
                    "authors": ["Juby210", "AutumnVN", "Nuckyz"],
                    "source": "betterFolders/index.tsx"
                },
                {
                    "name": "BetterGifAltText",
                    "description": "Uses a GIF’s tags or filename to give screen readers more context.",
                    "authors": ["V"],
                    "source": "betterGifAltText/index.ts"
                },
                {
                    "name": "BetterGifPicker",
                    "description": "Starts the GIF picker on your favorites.",
                    "authors": ["Samwich"],
                    "source": "betterGifPicker/index.ts"
                },
                {
                    "name": "BetterRoleContext",
                    "description": "Adds role editing and options for copying colors or viewing role icons to the role menu.",
                    "authors": ["V", "goodbee", "NightmareSan"],
                    "source": "betterRoleContext/index.tsx"
                },
                {
                    "name": "BetterRoleDot",
                    "description": "Lets you copy a role’s color and show role dots alongside colored usernames.",
                    "authors": ["V", "AutumnVN"],
                    "source": "betterRoleDot/index.ts"
                },
                {
                    "name": "BetterSearch",
                    "description": "Adds more options to the channel message search interface.",
                    "authors": ["theo"],
                    "source": "betterSearch/index.ts"
                },
                {
                    "name": "BetterSessions",
                    "description": "Adds session names, precise timestamps, and new-device alerts to the Devices menu.",
                    "authors": ["amia"],
                    "source": "betterSessions/index.tsx"
                },
                {
                    "name": "BetterSettings",
                    "description": "Improves how Discord’s settings menus open.",
                    "authors": ["Kyuuhachi"],
                    "source": "betterSettings/index.tsx"
                },
                {
                    "name": "BetterUploadButton",
                    "description": "Opens the upload picker with a click and the full menu with a right-click.",
                    "authors": ["fawn", "V"],
                    "source": "betterUploadButton/index.ts"
                },
                {
                    "name": "BetterYouTubeEmbeds",
                    "description": "Changes how YouTube embeds handle advertising and restricted playback.",
                    "authors": ["coolelectronics", "lillith <3", "V", "arHSM"]
                },
                {
                    "name": "BiggerStreamPreview",
                    "description": "Increases the size of stream previews.",
                    "authors": ["phil"],
                    "source": "biggerStreamPreview/index.tsx"
                },
                {
                    "name": "BlurNSFW",
                    "description": "Blurs attachments in age-restricted channels until you hover over them.",
                    "authors": ["V"],
                    "source": "blurNsfw/index.ts"
                },
                {
                    "name": "CallTimer",
                    "description": "Shows elapsed call time in voice channels and the connection panel.",
                    "authors": ["V", "MaxHerbold", "D3SOX"],
                    "source": "callTimer/index.tsx"
                },
                {
                    "name": "CharacterCounter",
                    "description": "Shows how many characters are in your message draft.",
                    "authors": ["thororen", "creations"],
                    "source": "characterCounter/index.tsx"
                },
                {
                    "name": "ChatInputButtonAPI",
                    "description": "Provides a shared interface for adding buttons to the message composer.",
                    "authors": ["V"],
                    "source": "_api/chatButtons.ts"
                },
                {
                    "name": "ClearURLs",
                    "description": "Strips tracking parameters from links you send.",
                    "authors": ["adryd", "thororen"],
                    "source": "clearURLs/index.ts"
                },
                {
                    "name": "ClientTheme",
                    "description": "Applies a custom color to Discord’s interface theme.",
                    "authors": ["Nuckyz"],
                    "source": "clientTheme/index.tsx"
                },
                {
                    "name": "ColorSighted",
                    "description": "Restores Discord’s older status indicators; those indicators rely on color.",
                    "authors": ["lewisakura"],
                    "source": "colorSighted/index.ts"
                },
                {
                    "name": "CommandsAPI",
                    "description": "Registers the commands provided by other plugins.",
                    "authors": ["ArjixWasTaken"],
                    "source": "_api/commands.ts"
                },
                {
                    "name": "ConcatenatedComponentExtractor",
                    "description": "Makes bundled Discord components available to other client modules.",
                    "authors": ["sadan"],
                    "source": "_core/concatenatedComponentExtractor.tsx"
                },
                {
                    "name": "ConsoleJanitor",
                    "description": "Filters selected messages from the developer console.",
                    "authors": ["Nuckyz", "sadan"],
                    "source": "consoleJanitor/index.tsx"
                },
                {
                    "name": "ConsoleShortcuts",
                    "description": "Adds aliases for common developer-console operations.",
                    "authors": ["V"],
                    "source": "consoleShortcuts/index.ts"
                },
                {
                    "name": "ContextMenuAPI",
                    "description": "Lets plugins customize Discord’s context menus.",
                    "authors": ["Nuckyz", "V", "Kyuuhachi"],
                    "source": "_api/contextMenu.ts"
                },
                {
                    "name": "CopyEmojiMarkdown",
                    "description": "Copies an emoji’s Discord markup for reuse.",
                    "authors": ["Happy enderman", "Vishnya"],
                    "source": "copyEmojiMarkdown/index.tsx"
                },
                {
                    "name": "CopyFileContents",
                    "description": "Copies the contents of a text attachment from a button on the file.",
                    "authors": ["Obsidian", "Nuckyz"],
                    "source": "copyFileContents/index.tsx"
                },
                {
                    "name": "CopyUserURLs",
                    "description": "Adds a profile link copy action to the user context menu.",
                    "authors": ["castdrian"],
                    "source": "copyUserURLs/index.tsx"
                },
                {
                    "name": "CrashHandler",
                    "description": "Attempts to restore the client interface after an error.",
                    "authors": ["Nuckyz"],
                    "source": "crashHandler/index.ts"
                },
                {
                    "name": "CustomCommands",
                    "description": "Lets you create your own slash commands and reusable tags.",
                    "authors": ["V", "Luny"],
                    "source": "customCommands/index.ts"
                },
                {
                    "name": "CustomIdle",
                    "description": "Lets you choose how long Discord waits before it sets your status to idle.",
                    "authors": ["newwares"],
                    "source": "customIdle/index.ts"
                },
                {
                    "name": "CustomRPC",
                    "description": "Lets you design a custom activity card for your Discord profile.",
                    "authors": ["Captain", "AutumnVN", "nin0dev", "c0nnorgg"],
                    "source": "customRPC/index.tsx"
                },
                {
                    "name": "Dearrow",
                    "description": "Uses DeArrow to display alternate titles and thumbnails on YouTube embeds.",
                    "authors": ["V"],
                    "source": "dearrow/index.tsx"
                },
                {
                    "name": "Decor",
                    "description": "Lets you create local avatar decorations or choose from presets.",
                    "authors": ["Fiery"],
                    "source": "decor/index.tsx"
                },
                {
                    "name": "DevCompanion",
                    "description": "Provides companion tools for plugin developers.",
                    "authors": ["V", "sadan"],
                    "source": "devCompanion.dev/index.tsx"
                },
                {
                    "name": "DirectFileDownload",
                    "description": "Downloads attachments directly from Discord’s desktop interface.",
                    "authors": ["I"],
                    "source": "directFileDownload.desktop/index.tsx"
                },
                {
                    "name": "DisableCallIdle",
                    "description": "Keeps Discord from moving you to an idle voice channel or dropping an idle DM call.",
                    "authors": ["Nuckyz"],
                    "source": "disableCallIdle/index.ts"
                },
                {
                    "name": "DisableDeepLinks",
                    "description": "Keeps Discord links in the browser by suppressing prompts to open the desktop app.",
                    "authors": ["V"],
                    "source": "noDeepLinks.web/index.ts"
                },
                {
                    "name": "DontRoundMyTimestamps",
                    "description": "Rounds relative ages down to the last full unit.",
                    "authors": ["Lexi"],
                    "source": "dontRoundMyTimestamps/index.ts"
                },
                {
                    "name": "DynamicImageModalAPI",
                    "description": "Lets image dialogs infer a missing width or height.",
                    "authors": ["sadan", "Nuckyz"],
                    "source": "_api/dynamicImageModalApi.ts"
                },
                {
                    "name": "EditUsers",
                    "description": "Changes how chosen users appear locally in your client.",
                    "authors": ["V"],
                    "source": "editUsers/index.tsx"
                },
                {
                    "name": "Experiments",
                    "description": "Exposes the client’s experiments and developer-only settings.",
                    "authors": ["Megumin", "V", "Nickyux", "BanTheNons", "Nuckyz"]
                },
                {
                    "name": "ExpressionManager",
                    "description": "Adds menu actions for managing, copying, or saving emojis and stickers.",
                    "authors": ["V", "Nuckyz", "Amelia", "sadan"],
                    "source": "expressionManager/index.tsx"
                },
                {
                    "name": "F8Break",
                    "description": "Adds an F8 shortcut to pause the client while DevTools is open.",
                    "authors": ["lewisakura"],
                    "source": "f8break/index.ts"
                },
                {
                    "name": "FakeNitro",
                    "description": "Emulates selected Nitro features in a modified client.",
                    "authors": ["ArjixWasTaken", "D3SOX", "V", "fawn", "Captain", "Nuckyz", "AutumnVN", "sadan"]
                },
                {
                    "name": "FakeProfileThemes",
                    "description": "Applies custom profile colors through compatible client themes.",
                    "authors": ["Alyxia Sother", "Remty"],
                    "source": "fakeProfileThemes/index.tsx"
                },
                {
                    "name": "FavoriteEmojiFirst",
                    "description": "Ranks favorite emojis higher in autocomplete and supports aliases.",
                    "authors": ["Syncxv", "V", "justjxke"],
                    "source": "favEmojiFirst/index.tsx"
                },
                {
                    "name": "FixCodeblockGap",
                    "description": "Removes the extra space after code blocks in messages.",
                    "authors": ["Grzesiek11"],
                    "source": "fixCodeblockGap/index.ts"
                },
                {
                    "name": "FixDiscordCss",
                    "description": "Addresses interface slowdowns caused by Discord’s styling.",
                    "authors": ["V"],
                    "source": "_core/fixDiscordCss.ts"
                },
                {
                    "name": "FixImagesQuality",
                    "description": "Loads images in their original resolution.",
                    "authors": ["Nuckyz", "V"],
                    "source": "fixImagesQuality/index.tsx"
                },
                {
                    "name": "FixSpotifyEmbeds",
                    "description": "Adds a separate volume setting for Spotify previews in messages.",
                    "authors": ["V"],
                    "source": "fixSpotifyEmbeds.desktop/index.tsx"
                },
                {
                    "name": "ForceOwnerCrown",
                    "description": "Keeps the server owner’s crown visible beside their name.",
                    "authors": ["D3SOX", "Nickyux"],
                    "source": "forceOwnerCrown/index.ts"
                },
                {
                    "name": "FriendInvites",
                    "description": "Adds commands for creating, viewing, and revoking friend invite links.",
                    "authors": ["afn", "Dziurwa"],
                    "source": "friendInvites/index.ts"
                },
                {
                    "name": "FullSearchContext",
                    "description": "Restores the full message menu on search results.",
                    "authors": ["V", "Syncxv"],
                    "source": "fullSearchContext/index.tsx"
                },
                {
                    "name": "GameActivityToggle",
                    "description": "Adds a shortcut near the voice controls for showing or hiding game activity.",
                    "authors": ["Nuckyz", "RuukuLada"],
                    "source": "gameActivityToggle/index.tsx"
                },
                {
                    "name": "GifPaste",
                    "description": "Places a selected GIF into the compose field so you can review it before sending.",
                    "authors": ["V"],
                    "source": "gifPaste/index.ts"
                },
                {
                    "name": "GifProviderSwitcher",
                    "description": "Lets you choose Tenor or Giphy as the GIF search provider.",
                    "authors": ["Lunascape", "V"],
                    "source": "gifProviderSwitcher/index.tsx"
                },
                {
                    "name": "GreetStickerPicker",
                    "description": "Lets you choose the sticker sent by Discord’s greeting button.",
                    "authors": ["V"],
                    "source": "greetStickerPicker/index.tsx"
                },
                {
                    "name": "HideMedia",
                    "description": "Hides attachments and embeds in individual messages from a hover action.",
                    "authors": ["V", "c0nnorgg"],
                    "source": "hideAttachments/index.tsx"
                },
                {
                    "name": "IgnoreActivities",
                    "description": "Lets you choose which activities stay off your presence status.",
                    "authors": ["Nuckyz", "Cookie"],
                    "source": "ignoreActivities/index.tsx"
                },
                {
                    "name": "ILoveSpam",
                    "description": "Displays messages the client normally hides as likely spam.",
                    "authors": ["botato", "nyako"],
                    "source": "iLoveSpam/index.ts"
                },
                {
                    "name": "ImageFilename",
                    "description": "Shows an image or GIF’s filename in a tooltip.",
                    "authors": ["V"],
                    "source": "imageFilename/index.ts"
                },
                {
                    "name": "ImageLink",
                    "description": "Keeps image URLs visible beside their previews.",
                    "authors": ["Kyuuhachi", "Sqaaakoi"],
                    "source": "imageLink/index.ts"
                },
                {
                    "name": "ImageZoom",
                    "description": "Adds a magnifying lens for images and animated GIFs.",
                    "authors": ["Syncxv"],
                    "source": "imageZoom/index.tsx"
                },
                {
                    "name": "ImplicitRelationships",
                    "description": "Adds automatically inferred relationships to the Friends view.",
                    "authors": ["Dolfies"],
                    "source": "implicitRelationships/index.ts"
                },
                {
                    "name": "IrcColors",
                    "description": "Gives chat usernames distinct colors inspired by IRC clients.",
                    "authors": ["Grzesiek11", "jamesbt365"],
                    "source": "ircColors/index.ts"
                },
                {
                    "name": "JumpToTop",
                    "description": "Adds a shortcut to the first message in a channel.",
                    "authors": ["Kaerion"],
                    "source": "jumpToTop/index.tsx"
                },
                {
                    "name": "KeepCurrentChannel",
                    "description": "Returns you to the previous channel when Discord reopens or you switch accounts.",
                    "authors": ["Nuckyz"],
                    "source": "keepCurrentChannel/index.ts"
                },
                {
                    "name": "LoadingQuotes",
                    "description": "Replaces the text shown while Discord loads.",
                    "authors": ["V", "KraXen72", "UlyssesZhan"],
                    "source": "loadingQuotes/index.ts"
                },
                {
                    "name": "MemberCount",
                    "description": "Displays server totals for members online, members overall, and users in voice.",
                    "authors": ["V", "Commandtechno", "Apexo"],
                    "source": "memberCount/index.tsx"
                },
                {
                    "name": "MemberListDecoratorsAPI",
                    "description": "Lets plugins add indicators to server and direct-message member lists.",
                    "authors": ["sunnie", "V"],
                    "source": "_api/memberListDecorators/index.tsx"
                },
                {
                    "name": "MentionAvatars",
                    "description": "Adds avatars or role icons to mentions.",
                    "authors": ["V", "SerStars"],
                    "source": "mentionAvatars/index.tsx"
                },
                {
                    "name": "MessageAccessoriesAPI",
                    "description": "Lets plugins attach additional interface elements below chat messages.",
                    "authors": ["Cynosphere"],
                    "source": "_api/messageAccessories.ts"
                },
                {
                    "name": "MessageClickActions",
                    "description": "Lets you change what happens when you click a message.",
                    "authors": ["V", "Key", "ZcraftElite", "omaw"],
                    "source": "messageClickActions/index.ts"
                },
                {
                    "name": "MessageDecorationsAPI",
                    "description": "Lets plugins add visual indicators to chat messages.",
                    "authors": ["sunnie"],
                    "source": "_api/messageDecorations/index.tsx"
                },
                {
                    "name": "MessageEventsAPI",
                    "description": "Makes message events available to other plugins.",
                    "authors": ["ArjixWasTaken", "hunt-g", "V"],
                    "source": "_api/messageEvents.ts"
                },
                {
                    "name": "MessageLatency",
                    "description": "Flags messages whose send time exceeded a configurable threshold.",
                    "authors": ["arHSM"],
                    "source": "messageLatency/index.tsx"
                },
                {
                    "name": "MessageLinkEmbeds",
                    "description": "Builds previews for links to other Discord messages.",
                    "authors": ["sunnie", "V", "RyanCaoDev"],
                    "source": "messageLinkEmbeds/index.tsx"
                },
                {
                    "name": "MessageLogger",
                    "description": "Keeps a temporary record of edited and deleted messages.",
                    "authors": ["rushii", "V", "AutumnVN", "Nickyux", "Kyuuhachi", "sadan", "justjxke", "f3tch"],
                    "source": "messageLogger/index.tsx"
                },
                {
                    "name": "MessagePopoverAPI",
                    "description": "Lets plugins add actions to the toolbar that appears over a message.",
                    "authors": ["King Fish", "V", "Nuckyz"],
                    "source": "_api/messagePopover.ts"
                },
                {
                    "name": "MessageUpdaterAPI",
                    "description": "Lets plugins refresh how a message is displayed.",
                    "authors": ["Nuckyz"],
                    "source": "_api/messageUpdater.ts"
                },
                {
                    "name": "MoreQuickReactions",
                    "description": "Customizes the emoji shortcuts available in a message’s reaction menu.",
                    "authors": ["V", "Sqaaakoi", "i am me"],
                    "source": "moreQuickReactions/index.ts"
                },
                {
                    "name": "MusicRichPresence",
                    "description": "Displays listening activity from Last.fm or ListenBrainz on your profile.",
                    "authors": ["rini", "V", "angelcube", "RuiNtD", "blahaj.zip", "archer_uwu"],
                    "source": "musicRichPresence/index.tsx"
                },
                {
                    "name": "MutedServersActivityBadge",
                    "description": "Keeps activity badges visible on muted servers.",
                    "authors": ["NiNoX"],
                    "source": "mutedServersActivityBadge/index.ts"
                },
                {
                    "name": "MutualGroupDMs",
                    "description": "Shows the group conversations you share with a user on their profile.",
                    "authors": ["amia"],
                    "source": "mutualGroupDMs/index.tsx"
                },
                {
                    "name": "NewGuildSettings",
                    "description": "Applies your preferred defaults when you join a server.",
                    "authors": ["Glitchy", "Nuckyz", "carince", "Mopi", "GabiRP"],
                    "source": "newGuildSettings/index.tsx"
                },
                {
                    "name": "NicknameIconsAPI",
                    "description": "Lets plugins show icons alongside profile nicknames.",
                    "authors": ["Nuckyz"],
                    "source": "_api/nicknameIcons.ts"
                },
                {
                    "name": "NoBlockedMessages",
                    "description": "Hides messages from accounts you’ve blocked or ignored.",
                    "authors": ["rushii", "Samu", "jamesbt365", "Elvyra", "Etorix"],
                    "source": "noBlockedMessages/index.ts"
                },
                {
                    "name": "NoDevtoolsWarning",
                    "description": "Suppresses a developer-console safety warning and affects credential protection.",
                    "authors": ["V"]
                },
                {
                    "name": "NoF1",
                    "description": "Turns off the F1 help shortcut.",
                    "authors": ["Cynosphere"],
                    "source": "noF1/index.ts"
                },
                {
                    "name": "NoMaskedUrlPaste",
                    "description": "Keeps pasted links visible when you paste over selected text.",
                    "authors": ["CatNoir"],
                    "source": "noMaskedUrlPaste/index.ts"
                },
                {
                    "name": "NoMiddleClickPaste",
                    "description": "Disables middle-click paste on Linux.",
                    "authors": ["Darxoon"],
                    "source": "noMiddleClickPaste/index.ts"
                },
                {
                    "name": "NoMosaic",
                    "description": "Shows message images without Discord’s mosaic layout.",
                    "authors": ["AutumnVN"],
                    "source": "noMosaic/index.ts"
                },
                {
                    "name": "NoOnboardingDelay",
                    "description": "Removes the wait time added by the client during server onboarding.",
                    "authors": ["nekohaxx"],
                    "source": "noOnboardingDelay/index.ts"
                },
                {
                    "name": "NoPendingCount",
                    "description": "Hides counters for pending requests and offers.",
                    "authors": ["amia"],
                    "source": "noPendingCount/index.ts"
                },
                {
                    "name": "NoProfileThemes",
                    "description": "Hides other users’ custom profile themes on your client.",
                    "authors": ["TheKodeToad"],
                    "source": "noProfileThemes/index.ts"
                },
                {
                    "name": "NoReplyMention",
                    "description": "Starts replies with the recipient ping turned off.",
                    "authors": ["DustyAngel47", "rae", "pylix", "outfoxxed", "Rockykln"],
                    "source": "noReplyMention/index.tsx"
                },
                {
                    "name": "NoServerEmojis",
                    "description": "Hides server emojis in the autocomplete suggestions.",
                    "authors": ["UlyssesZhan"],
                    "source": "noServerEmojis/index.ts"
                },
                {
                    "name": "NoSystemBadge",
                    "description": "Hides unread badges on the desktop taskbar and system tray.",
                    "authors": ["rushii"],
                    "source": "noSystemBadge.discordDesktop/index.ts"
                },
                {
                    "name": "NoticesAPI",
                    "description": "Keeps plugin notices from being dismissed automatically.",
                    "authors": ["V"],
                    "source": "_api/notices.ts"
                },
                {
                    "name": "NotificationVolume",
                    "description": "Lets you set a separate volume for notifications and in-app sounds.",
                    "authors": ["philipbry"],
                    "source": "notificationVolume/index.ts"
                },
                {
                    "name": "NoTrack",
                    "description": "Disables selected analytics, metrics, and crash reporting in the client.",
                    "authors": ["Cynosphere", "V", "Nuckyz", "arrow", "Cramber"],
                    "source": "_core/noTrack.ts"
                },
                {
                    "name": "NoTypingAnimation",
                    "description": "Freezes the animated dots in the typing indicator.",
                    "authors": ["AutumnVN"],
                    "source": "noTypingAnimation/index.ts"
                },
                {
                    "name": "NoUnblockToJump",
                    "description": "Lets you navigate to messages without changing your blocked or ignored list.",
                    "authors": ["rini"],
                    "source": "noUnblockToJump/index.ts"
                },
                {
                    "name": "OnePingPerDM",
                    "description": "Plays one sound for a DM until you read its unread messages.",
                    "authors": ["ProffDea"],
                    "source": "onePingPerDM/index.ts"
                },
                {
                    "name": "OpenInApp",
                    "description": "Opens supported links in their associated applications.",
                    "authors": ["V", "Chloe"],
                    "source": "openInApp/index.ts"
                },
                {
                    "name": "OverrideForumDefaults",
                    "description": "Lets you set preferred forum layouts and sort orders.",
                    "authors": ["Inbestigator"],
                    "source": "overrideForumDefaults/index.tsx"
                },
                {
                    "name": "PauseInvitesForever",
                    "description": "Adds an indefinite pause option for server invites.",
                    "authors": ["Dolfies", "amia"],
                    "source": "pauseInvitesForever/index.tsx"
                },
                {
                    "name": "PermissionFreeWill",
                    "description": "Overrides client-side restrictions in the channel permission editor.",
                    "authors": ["lewisakura"]
                },
                {
                    "name": "PermissionsViewer",
                    "description": "Shows the roles and permissions available to a user or channel.",
                    "authors": ["Nuckyz", "V"],
                    "source": "permissionsViewer/index.tsx"
                },
                {
                    "name": "PetPet",
                    "description": "Creates an animated petting GIF from an image with a slash command.",
                    "authors": ["V", "u32"],
                    "source": "petpet/index.ts"
                },
                {
                    "name": "PictureInPicture",
                    "description": "Adds a pop-out picture-in-picture control to videos.",
                    "authors": ["Lumap"],
                    "source": "pictureInPicture/index.tsx"
                },
                {
                    "name": "PinDMs",
                    "description": "Pins conversations to the top of your direct message list.",
                    "authors": ["V", "Syncxv"],
                    "source": "pinDms/index.tsx"
                },
                {
                    "name": "PlainFolderIcon",
                    "description": "Displays a simple folder icon without miniature server icons.",
                    "authors": ["botato"],
                    "source": "plainFolderIcon/index.ts"
                },
                {
                    "name": "PlatformIndicators",
                    "description": "Shows whether a user is on desktop, mobile, or web when Discord reports it.",
                    "authors": ["kemo", "sunnie", "Nuckyz", "V", "neoarz"],
                    "source": "platformIndicators/index.tsx"
                },
                {
                    "name": "PreviewMessage",
                    "description": "Lets you see how a draft will render before posting it.",
                    "authors": ["Syncxv"],
                    "source": "previewMessage/index.tsx"
                },
                {
                    "name": "QuickMention",
                    "description": "Adds a shortcut for mentioning a message’s author.",
                    "authors": ["kemo"],
                    "source": "quickMention/index.tsx"
                },
                {
                    "name": "QuickReply",
                    "description": "Adds keyboard shortcuts for replying to or editing recent messages.",
                    "authors": ["fawn", "V", "pylix"],
                    "source": "quickReply/index.ts"
                },
                {
                    "name": "ReactErrorDecoder",
                    "description": "Decodes abbreviated React errors for debugging.",
                    "authors": ["Cynosphere", "maisy"],
                    "source": "reactErrorDecoder/index.ts"
                },
                {
                    "name": "ReadAllNotificationsButton",
                    "description": "Marks server notifications as read from one control.",
                    "authors": ["kemo", "krystalskullofficial"],
                    "source": "readAllNotificationsButton/index.tsx"
                },
                {
                    "name": "RelationshipNotifier",
                    "description": "Notifies you when you’re removed from a friendship, group chat, or server.",
                    "authors": ["nick"],
                    "source": "relationshipNotifier/index.ts"
                },
                {
                    "name": "ReplaceGoogleSearch",
                    "description": "Changes the search engine used by Discord’s selection menu.",
                    "authors": ["Moxxie", "Ethan"],
                    "source": "replaceGoogleSearch/index.tsx"
                },
                {
                    "name": "ReplyTimestamp",
                    "description": "Shows when the original message was sent in the reply preview.",
                    "authors": ["Kyuuhachi"],
                    "source": "replyTimestamp/index.tsx"
                },
                {
                    "name": "RevealAllSpoilers",
                    "description": "Adds keyboard modifiers for revealing several spoiler blocks together.",
                    "authors": ["whqwert"],
                    "source": "revealAllSpoilers/index.ts"
                },
                {
                    "name": "ReverseImageSearch",
                    "description": "Adds reverse image search to the image menu.",
                    "authors": ["V", "Nuckyz"],
                    "source": "reverseImageSearch/index.tsx"
                },
                {
                    "name": "ReviewDB",
                    "description": "Adds a community review panel to user profiles.",
                    "authors": ["mantikafasi", "V"],
                    "source": "reviewDB/index.tsx"
                },
                {
                    "name": "RoleColorEverywhere",
                    "description": "Uses a member’s highest role color in more parts of the interface.",
                    "authors": ["King Fish", "lewisakura", "AutumnVN", "Kyuuhachi", "jamesbt365"],
                    "source": "roleColorEverywhere/index.tsx"
                },
                {
                    "name": "SecretRingToneEnabler",
                    "description": "Uses Discord’s alternate ringtone outside special events.",
                    "authors": ["Andrew-DLO", "Fiery", "RamziAH"],
                    "source": "secretRingTone/index.ts"
                },
                {
                    "name": "SendTimestamps",
                    "description": "Adds a composer tool for sharing timezone-aware timestamps.",
                    "authors": ["V", "GGTyler", "Grzesiek11"],
                    "source": "sendTimestamps/index.tsx"
                },
                {
                    "name": "ServerInfo",
                    "description": "Adds a panel for viewing information about the current server.",
                    "authors": ["V", "Nuckyz", "Z1xus"],
                    "source": "serverInfo/index.tsx"
                },
                {
                    "name": "ServerListAPI",
                    "description": "Provides shared hooks for plugins that customize the server sidebar.",
                    "authors": ["kemo", "Etorix"],
                    "source": "_api/serverList.ts"
                },
                {
                    "name": "ServerListIndicators",
                    "description": "Displays an online-friend or server count in the server sidebar.",
                    "authors": ["rini", "Panniku"],
                    "source": "serverListIndicators/index.tsx"
                },
                {
                    "name": "Settings",
                    "description": "Adds the client’s settings screens and diagnostic information.",
                    "authors": ["V", "Megumin"],
                    "source": "_core/settings.tsx"
                },
                {
                    "name": "ShikiCodeblocks",
                    "description": "Adds editor-style syntax highlighting to code blocks through Shiki.",
                    "authors": ["Vap0r1ze"],
                    "source": "shikiCodeblocks.desktop/index.tsx"
                },
                {
                    "name": "ShowAllMessageButtons",
                    "description": "Keeps message action buttons visible without a modifier key.",
                    "authors": ["Nuckyz"],
                    "source": "showAllMessageButtons/index.ts"
                },
                {
                    "name": "ShowConnections",
                    "description": "Shows linked accounts in user previews and the DM sidebar.",
                    "authors": ["TheKodeToad"],
                    "source": "showConnections/index.tsx"
                },
                {
                    "name": "ShowHiddenChannels",
                    "description": "Displays metadata about channels that are hidden from the normal channel list.",
                    "authors": ["BigDuck", "Average React Enjoyer", "D3SOX", "V", "Nuckyz", "Nickyux", "rini", "Oggetto"]
                },
                {
                    "name": "ShowHiddenThings",
                    "description": "Displays some interface information normally reserved for moderators.",
                    "authors": ["Dolfies"]
                },
                {
                    "name": "ShowMeYourName",
                    "description": "Lets you choose which nicknames and usernames appear in chat.",
                    "authors": ["Etorix", "rini", "TheKodeToad", "sadan", "prism", "penguinwokrs"],
                    "source": "showMeYourName/index.tsx"
                },
                {
                    "name": "ShowTimeoutDuration",
                    "description": "Displays the remaining time on a visible moderation timeout.",
                    "authors": ["V", "Sqaaakoi"],
                    "source": "showTimeoutDuration/index.tsx"
                },
                {
                    "name": "SilentMessageToggle",
                    "description": "Adds a composer switch for messages that won’t play a notification sound.",
                    "authors": ["Nuckyz", "CatNoir", "Z1xus"],
                    "source": "silentMessageToggle/index.tsx"
                },
                {
                    "name": "SilentTyping",
                    "description": "Keeps your typing activity from appearing in chat.",
                    "authors": ["V", "rini", "Im_Banana", "Etorix"],
                    "source": "silentTyping/index.tsx"
                },
                {
                    "name": "SortFriends",
                    "description": "Orders incoming friend requests by when they arrived.",
                    "authors": ["Megumin", "gii"],
                    "source": "sortFriendRequests/index.tsx"
                },
                {
                    "name": "SpotifyCrack",
                    "description": "Changes restrictions around Spotify listening activity.",
                    "authors": ["Cynosphere", "Nuckyz"]
                },
                {
                    "name": "SpotifyShareCommands",
                    "description": "Shares the current Spotify track, album, or artist with slash commands.",
                    "authors": ["katlyn"],
                    "source": "spotifyShareCommands/index.ts"
                },
                {
                    "name": "StartupTimings",
                    "description": "Shows a breakdown of client startup time in settings.",
                    "authors": ["Megumin"],
                    "source": "startupTimings/index.tsx"
                },
                {
                    "name": "StickerPaste",
                    "description": "Places the selected sticker in the compose field before it’s sent.",
                    "authors": ["Im_Banana"],
                    "source": "stickerPaste/index.ts"
                },
                {
                    "name": "StreamerModeOn",
                    "description": "Turns on Discord’s streamer mode when you begin sharing.",
                    "authors": ["icedmarina"],
                    "source": "streamerModeOnStream/index.ts"
                },
                {
                    "name": "SuperReactionTweaks",
                    "description": "Controls how many Super Reaction animations can play together and adjusts the default reaction type.",
                    "authors": ["Fiery", "ant0n"],
                    "source": "superReactionTweaks/index.ts"
                },
                {
                    "name": "SupportHelper",
                    "description": "Adds tools that help users share client diagnostics for support.",
                    "authors": ["V"],
                    "source": "_core/supportHelper.tsx"
                },
                {
                    "name": "TextReplace",
                    "description": "Applies configurable text substitutions in your messages.",
                    "authors": ["AutumnVN", "TheKodeToad", "Etorix", "Ape", "rot"],
                    "source": "textReplace/index.tsx"
                },
                {
                    "name": "ThemeAttributes",
                    "description": "Exposes additional interface attributes for theme authors.",
                    "authors": ["V", "BoardTM"],
                    "source": "themeAttributes/index.ts"
                },
                {
                    "name": "Translate",
                    "description": "Translates messages using a configurable provider, including Google, DeepL, or Kagi.",
                    "authors": ["V", "AshtonMemer", "koish1"],
                    "source": "translate/index.tsx"
                },
                {
                    "name": "TypingIndicator",
                    "description": "Shows a typing indicator alongside the channel where someone is typing.",
                    "authors": ["Nuckyz", "fawn", "Sqaaakoi"],
                    "source": "typingIndicator/index.tsx"
                },
                {
                    "name": "TypingTweaks",
                    "description": "Adds avatars and role colors to Discord’s typing indicator.",
                    "authors": ["zt", "sadan", "MrDiamond"],
                    "source": "typingTweaks/index.tsx"
                },
                {
                    "name": "Unindent",
                    "description": "Removes common leading whitespace from code blocks.",
                    "authors": ["V"],
                    "source": "unindent/index.ts"
                },
                {
                    "name": "UnlockedAvatarZoom",
                    "description": "Extends the zoom range when cropping a profile picture.",
                    "authors": ["nakoyasha"],
                    "source": "unlockedAvatarZoom/index.ts"
                },
                {
                    "name": "UnsuppressEmbeds",
                    "description": "Adds an action to restore a hidden link preview.",
                    "authors": ["rad", "HypedDomi"],
                    "source": "unsuppressEmbeds/index.tsx"
                },
                {
                    "name": "UserMessagesPronouns",
                    "description": "Shows pronouns alongside usernames in chat.",
                    "authors": ["Tyman", "TheKodeToad", "V", "Elvyra"],
                    "source": "userMessagesPronouns/index.ts"
                },
                {
                    "name": "UserSettingsAPI",
                    "description": "Makes Discord’s settings groups and labels available to plugins.",
                    "authors": ["Nuckyz"],
                    "source": "_api/userSettings.ts"
                },
                {
                    "name": "UserVoiceShow",
                    "description": "Adds a voice-presence indicator for users.",
                    "authors": ["Nuckyz", "LordElias", "omaw"],
                    "source": "userVoiceShow/index.tsx"
                },
                {
                    "name": "USRBG",
                    "description": "Displays community-hosted profile banners from USRBG.",
                    "authors": ["AutumnVN", "katlyn", "pylix", "TheKodeToad"],
                    "source": "usrbg/index.tsx"
                },
                {
                    "name": "ValidReply",
                    "description": "Improves loading for the original message in a reply preview.",
                    "authors": ["newwares"],
                    "source": "validReply/index.ts"
                },
                {
                    "name": "ValidUser",
                    "description": "Improves display of mentions when a user’s profile information hasn’t loaded.",
                    "authors": ["V", "Dolfies"],
                    "source": "validUser/index.tsx"
                },
                {
                    "name": "VcNarrator",
                    "description": "Reads out join, leave, and move events in voice channels.",
                    "authors": ["V"],
                    "source": "vcNarrator/index.tsx"
                },
                {
                    "name": "VesktopPatches",
                    "description": "Applies compatibility adjustments for Vesktop and Equibop.",
                    "authors": ["V"],
                    "source": "_core/vesktopPatches.vesktop.tsx"
                },
                {
                    "name": "ViewIcons",
                    "description": "Makes profile images, banners, and other icons easier to open at full size.",
                    "authors": ["V", "TheKodeToad", "Nuckyz", "verticalsync."],
                    "source": "viewIcons/index.tsx"
                },
                {
                    "name": "ViewRaw",
                    "description": "Lets you inspect the message, channel, and server data available to your client.",
                    "authors": ["King Fish", "V", "rad", "lillith <3"],
                    "source": "viewRaw/index.tsx"
                },
                {
                    "name": "VoiceChatDoubleClick",
                    "description": "Requires a double-click to join a voice channel.",
                    "authors": ["V", "D3SOX", "sadan"],
                    "source": "vcDoubleClick/index.ts"
                },
                {
                    "name": "VoiceDownload",
                    "description": "Adds a download action to voice-message attachments.",
                    "authors": ["puv"],
                    "source": "voiceDownload/index.tsx"
                },
                {
                    "name": "VoiceMessages",
                    "description": "Adds the ability to record and send voice messages from the desktop composer.",
                    "authors": ["V", "Vap0r1ze", "Nickyux"],
                    "source": "voiceMessages/index.tsx"
                },
                {
                    "name": "VolumeBooster",
                    "description": "Extends the volume range for individual users and streams.",
                    "authors": ["Nuckyz", "sadan"],
                    "source": "volumeBooster/index.ts"
                },
                {
                    "name": "WebContextMenus",
                    "description": "Restores common link, image, and text menus in the web client.",
                    "authors": ["V"],
                    "source": "webContextMenus.web/index.ts"
                },
                {
                    "name": "WebKeybinds",
                    "description": "Restores selected Discord shortcuts for supported web-based clients.",
                    "authors": ["V", "Davri"],
                    "source": "webKeybinds.web/index.ts"
                },
                {
                    "name": "WebPWA",
                    "description": "Makes Discord installable as a progressive web app and adds related window controls.",
                    "authors": ["ThaUnknown_"],
                    "source": "webPWA.browser/index.tsx"
                },
                {
                    "name": "WebRichPresence",
                    "description": "Displays activity through the experimental arRPC integration on Discord Web.",
                    "authors": ["Ducko"],
                    "source": "arRPC.web/index.tsx"
                },
                {
                    "name": "WebScreenShare",
                    "description": "Adds resolution, frame rate, encoding, and audio controls to web screen sharing.",
                    "authors": ["ThaUnknown_"],
                    "source": "webScreenShare.browser/index.tsx"
                },
                {
                    "name": "WebScreenShareFixes",
                    "description": "Adjusts bitrate, audio, and encoding choices for screen sharing in Chromium-based clients.",
                    "authors": ["kaitlyn", "ThaUnknown_"],
                    "source": "webScreenShareFixes.web/index.ts"
                },
                {
                    "name": "WhoReacted",
                    "description": "Shows the avatars of people who reacted beside each message reaction.",
                    "authors": ["V", "Kanna", "newwares", "paige"],
                    "source": "whoReacted/index.tsx"
                },
                {
                    "name": "XSOverlay",
                    "description": "Forwards Discord notifications to the XSOverlay interface in VR.",
                    "authors": ["nyako"],
                    "source": "xsOverlay/index.tsx"
                }
            ]
        },
        {
            "id": "equicord",
            "name": "Equicord",
            "directory": "equicordplugins",
            "entries": [
                {
                    "name": "AdvancedPermissions",
                    "description": "Opens the advanced permissions view by default.",
                    "authors": ["bastih18"],
                    "source": "advancedPermissions/index.tsx"
                },
                {
                    "name": "AltKrispSwitch",
                    "description": "Changes the noise-suppression toggle to switch between Krisp and no suppression.",
                    "authors": ["newwares"],
                    "source": "altKrispSwitch/index.tsx"
                },
                {
                    "name": "AlwaysExpandProfiles",
                    "description": "Opens the full profile view when you select a user.",
                    "authors": ["thororen"],
                    "source": "alwaysExpandProfiles/index.ts"
                },
                {
                    "name": "Animalese",
                    "description": "Plays Animal Crossing-style sounds alongside messages.",
                    "authors": ["ryanamay", "Mocha"],
                    "source": "animalese/index.ts"
                },
                {
                    "name": "AtSomeone",
                    "description": "Picks a random person to mention.",
                    "authors": ["Joona"],
                    "source": "atSomeone/index.ts"
                },
                {
                    "name": "AudioPlayerAPI",
                    "description": "Lets plugins play Discord sounds and audio from external URLs.",
                    "authors": ["Etorix"],
                    "source": "_api/audioPlayer.ts"
                },
                {
                    "name": "AutoJumpToMessage",
                    "description": "Opens the channel connected to an incoming message.",
                    "authors": ["k304"],
                    "source": "autoJumpToMessage/index.ts"
                },
                {
                    "name": "AutoZipper",
                    "description": "Packages selected file types and folders before they’re uploaded.",
                    "authors": ["Snowy"],
                    "source": "autoZipper/index.ts"
                },
                {
                    "name": "BannersEverywhere",
                    "description": "Adds profile banners to the member list.",
                    "authors": ["lillith <3", "AutumnVN"],
                    "source": "bannersEverywhere/index.tsx"
                },
                {
                    "name": "BetterActivities",
                    "description": "Displays activity icons in the member list and expands the available activity view.",
                    "authors": ["D3SOX", "ArjixWasTaken", "AutumnVN", "thororen"],
                    "source": "betterActivities/index.tsx"
                },
                {
                    "name": "BetterAudioPlayer",
                    "description": "Adds waveform and frequency visualizers to audio attachments.",
                    "authors": ["creations"],
                    "source": "betterAudioPlayer.desktop/index.tsx"
                },
                {
                    "name": "BetterBackreading",
                    "description": "Makes older messages load earlier as you scroll up.",
                    "authors": ["Etorix"],
                    "source": "betterBackreading/index.tsx"
                },
                {
                    "name": "BetterBanReasons",
                    "description": "Lets server moderators configure reusable reasons in the ban dialog.",
                    "authors": ["Inbestigator", "yonn2222"],
                    "source": "betterBanReasons/index.tsx"
                },
                {
                    "name": "BetterBlockedUsers",
                    "description": "Adds search and selection controls to the blocked-account settings.",
                    "authors": ["TheArmagan"],
                    "source": "betterBlockedUsers/index.tsx"
                },
                {
                    "name": "BetterCommands",
                    "description": "Adds interface and usability improvements to the command picker.",
                    "authors": ["thororen"],
                    "source": "betterCommands/index.ts"
                },
                {
                    "name": "BetterForwards",
                    "description": "Changes message forwarding and includes an age-restriction bypass.",
                    "authors": ["thororen", "sadan", "nin0dev", "VillainsRule", "Davri"]
                },
                {
                    "name": "BetterImageEditor",
                    "description": "Keeps an image shelf in the profile editor and remembers crop settings.",
                    "authors": ["heart_menace"],
                    "source": "betterImageEditor/index.tsx"
                },
                {
                    "name": "BetterInvites",
                    "description": "Shows invite expiration and adds shortcuts to invite and server details.",
                    "authors": ["i am me", "thororen"],
                    "source": "betterInvites/index.tsx"
                },
                {
                    "name": "BetterMutualServers",
                    "description": "Shows roles and join dates in the list of shared servers.",
                    "authors": ["Z1xus"],
                    "source": "betterMutualServers/index.tsx"
                },
                {
                    "name": "BetterPlusReacts",
                    "description": "Uses plus-sign shortcuts to add emojis to recent messages.",
                    "authors": ["Joona"],
                    "source": "betterPlusReacts/index.ts"
                },
                {
                    "name": "BetterPollDetails",
                    "description": "Shows available poll totals and percentages alongside the voting controls.",
                    "authors": ["lethied"],
                    "source": "betterPollDetails/index.ts"
                },
                {
                    "name": "BetterTimeMention",
                    "description": "Supports durations, time zones, and additional formats in time mentions.",
                    "authors": ["creations"],
                    "source": "betterTimeMention/index.ts"
                },
                {
                    "name": "BlockKeywords",
                    "description": "Locally hides messages containing keywords you specify.",
                    "authors": ["catcraft", "secp192k1"],
                    "source": "blockKeywords/index.tsx"
                },
                {
                    "name": "BlockKrisp",
                    "description": "Prevents the Krisp noise-suppression module from loading.",
                    "authors": ["D3SOX"],
                    "source": "blockKrisp/index.ts"
                },
                {
                    "name": "BypassPinPrompt",
                    "description": "Skips the confirmation dialog when you pin a message.",
                    "authors": ["thororen"],
                    "source": "bypassPinPrompt/index.ts"
                },
                {
                    "name": "BypassStatus",
                    "description": "Lets notifications from selected people or channels through Do Not Disturb.",
                    "authors": ["Inbestigator"],
                    "source": "bypassStatus/index.tsx"
                },
                {
                    "name": "CancelFriendRequest",
                    "description": "Lets you cancel a pending outgoing request from a user’s profile.",
                    "authors": ["omaw"],
                    "source": "pendingFriendRequest/index.tsx"
                },
                {
                    "name": "ChannelBadges",
                    "description": "Distinguishes channel types with small badges.",
                    "authors": ["creations", "thororen"],
                    "source": "channelBadges/index.tsx"
                },
                {
                    "name": "ChannelTabs",
                    "description": "Organizes frequently visited channels into browser-style tabs.",
                    "authors": ["sunnie", "TheKodeToad", "keifufu", "Nickyux", "DiabeloDEV", "justjxke", "Key"],
                    "source": "channelTabs/index.tsx"
                },
                {
                    "name": "CleanChannelName",
                    "description": "Hides decorative characters in displayed channel names.",
                    "authors": ["AutumnVN"],
                    "source": "cleanChannelName/index.tsx"
                },
                {
                    "name": "CleanerChannelGroups",
                    "description": "Keeps collapsed channel categories closed when a channel has unreads.",
                    "authors": ["justjxke"],
                    "source": "cleanerChannelGroups/index.ts"
                },
                {
                    "name": "ClickableRoles",
                    "description": "Shows members associated with a role when you click it on a profile.",
                    "authors": ["prism"],
                    "source": "clickableRoles/index.tsx"
                },
                {
                    "name": "ClientSideBlock",
                    "description": "Hides content from selected users on your own client.",
                    "authors": ["Samwich", "KamiRu"],
                    "source": "clientSideBlock/index.tsx"
                },
                {
                    "name": "ClipsEnhancements",
                    "description": "Extends Discord’s recording options for clips, including length and frame rate.",
                    "authors": ["niko", "Joona", "Key"],
                    "source": "clipsEnhancements.discordDesktop/index.tsx"
                },
                {
                    "name": "ClipUpload",
                    "description": "Adds a control for uploading a local video as a Discord clip.",
                    "authors": ["qdnx", "BachLe2000", "pandaptable", "zeyno36", "jahsohsani"],
                    "source": "clipUpload.desktop/index.tsx"
                },
                {
                    "name": "CollapsibleUI",
                    "description": "Lets you collapse parts of the channel, member, or account interface.",
                    "authors": ["Benjii"],
                    "source": "collapsibleUi/index.tsx"
                },
                {
                    "name": "CommandPalette",
                    "description": "Provides a searchable launcher for Discord actions.",
                    "authors": ["justjxke"],
                    "source": "commandPalette/index.tsx"
                },
                {
                    "name": "ConcatenatedModules",
                    "description": "Makes bundled modules discoverable by other parts of the client.",
                    "authors": ["thororen"],
                    "source": "_core/concatenatedModules.tsx"
                },
                {
                    "name": "ContentWarning",
                    "description": "Blurs messages containing trigger words you’ve configured.",
                    "authors": ["camila314"],
                    "source": "contentWarning/index.tsx"
                },
                {
                    "name": "CopyProfileColors",
                    "description": "Copies the colors from a profile gradient for reuse.",
                    "authors": ["Crxa", "Cortex", "gir0fa"],
                    "source": "copyProfileColors/index.tsx"
                },
                {
                    "name": "CopyStatusUrls",
                    "description": "Adds a right-click action for copying a status link.",
                    "authors": ["sadan"],
                    "source": "copyStatusUrls/index.ts"
                },
                {
                    "name": "CopyUserMention",
                    "description": "Adds a copy-mention action to the user menu.",
                    "authors": ["Cortex", "castdrian"],
                    "source": "copyUserMention/index.tsx"
                },
                {
                    "name": "CursorBuddy",
                    "description": "Adds a small character that follows your cursor.",
                    "authors": ["V", "adryd", "Nexpid", "ZcraftElite"],
                    "source": "cursorBuddy/index.tsx"
                },
                {
                    "name": "CustomFolderIcons",
                    "description": "Uses a PNG of your choice as a server folder icon.",
                    "authors": ["sadan"],
                    "source": "customFolderIcons/index.tsx"
                },
                {
                    "name": "CustomSounds",
                    "description": "Lets you replace individual Discord sounds.",
                    "authors": ["ScattrdBlade", "TheKodeToad"],
                    "source": "customSounds/index.tsx"
                },
                {
                    "name": "CustomStatusTimeouts",
                    "description": "Adds custom expiration presets to the presence menu.",
                    "authors": ["Kiri", "thororen"],
                    "source": "customStatusTimeouts/index.tsx"
                },
                {
                    "name": "CustomTimestamps",
                    "description": "Changes the date and time formats used in chat and tooltips.",
                    "authors": ["rini", "nvhhr", "Suffocate", "Obsidian"],
                    "source": "customTimestamps/index.tsx"
                },
                {
                    "name": "CustomUserColors",
                    "description": "Applies local display colors to selected users.",
                    "authors": ["mochie"],
                    "source": "customUserColors/index.tsx"
                },
                {
                    "name": "Declutter",
                    "description": "Lets you hide selected decorations and promotional interface elements.",
                    "authors": ["Leon135", "prism", "Kyuuhachi", "SomeAspy"],
                    "source": "declutter/index.tsx"
                },
                {
                    "name": "DecodeBase64",
                    "description": "Reads Base64-encoded text from a message.",
                    "authors": ["ThePirateStoner"],
                    "source": "baseDecoder/index.tsx"
                },
                {
                    "name": "DisableCameras",
                    "description": "Starts voice calls with cameras disabled.",
                    "authors": ["Joona"],
                    "source": "disableCameras/index.tsx"
                },
                {
                    "name": "DiscordDevBanner",
                    "description": "Displays the banner containing Discord’s build identifier.",
                    "authors": ["krystalskullofficial", "thororen"],
                    "source": "discordDevBanner/index.tsx"
                },
                {
                    "name": "DownloadAllAttachments",
                    "description": "Adds one menu action for saving every attachment in a message.",
                    "authors": ["dhopcs", "sprxsheep"],
                    "source": "downloadAllAttachments/index.tsx"
                },
                {
                    "name": "DraftNavigator",
                    "description": "Searches unsent drafts and jumps back to their channels.",
                    "authors": ["rot"],
                    "source": "draftNavigator/index.tsx"
                },
                {
                    "name": "DragFavoriteEmotes",
                    "description": "Lets you reorder favorite emojis by dragging them.",
                    "authors": ["PWall"],
                    "source": "dragFavoriteEmotes/index.tsx"
                },
                {
                    "name": "Dragify",
                    "description": "Inserts a mention or invite when you drag an appropriate item into the composer.",
                    "authors": ["justjxke"],
                    "source": "dragify/index.tsx"
                },
                {
                    "name": "DuplicateCategory",
                    "description": "Copies a server category with its permission settings.",
                    "authors": ["lethied"],
                    "source": "duplicateCategory/index.tsx"
                },
                {
                    "name": "ElementHighlighter",
                    "description": "Highlights selected interface elements for inspection.",
                    "authors": ["prism"],
                    "source": "elementHighlighter.dev/index.tsx"
                },
                {
                    "name": "EquibopStreamFixes",
                    "description": "Adjusts encoding and video quality for streams on Equibop.",
                    "authors": ["creations"],
                    "source": "equibopStreamFixes.equibop/index.tsx"
                },
                {
                    "name": "EquicordHelper",
                    "description": "Adds support utilities and adjustments for known client crashes.",
                    "authors": ["thororen", "verticalsync.", "hs50"],
                    "source": "equicordHelper/index.tsx"
                },
                {
                    "name": "EquicordToolbox",
                    "description": "Groups frequently used Equicord actions in the channel header.",
                    "authors": ["V", "AutumnVN"],
                    "source": "equicordToolbox/index.tsx"
                },
                {
                    "name": "Equissant",
                    "description": "Adds a croissant-themed effect after a configurable number of clicks.",
                    "authors": ["SomeAspy", "thororen"],
                    "source": "equissant/index.ts"
                },
                {
                    "name": "EquiTweaks",
                    "description": "Collects small interface changes and compatibility fixes.",
                    "authors": ["thororen", "verticalsync.", "hs50", "Key", "SerStars", "mja00", "omaw", "Samwich", "AutumnVN", "August (auggeeo)", "secp192k1", "tie", "ItzMeShadow999", "luqenov", "lethied"],
                    "source": "equiTweaks/index.tsx"
                },
                {
                    "name": "ExitSounds",
                    "description": "Plays a sound when you disconnect from a voice channel.",
                    "authors": ["prism"],
                    "source": "exitSounds/index.tsx"
                },
                {
                    "name": "ExportMessages",
                    "description": "Saves selected messages to a local file.",
                    "authors": ["veygax", "dat_insanity"],
                    "source": "exportMessages/index.tsx"
                },
                {
                    "name": "FastDeleteChannels",
                    "description": "Adds a quicker way for authorized moderators to delete a channel.",
                    "authors": ["thororen"],
                    "source": "fastDeleteChannels/index.tsx"
                },
                {
                    "name": "FavoriteAnything",
                    "description": "Lets you favorite files, images, and videos from messages.",
                    "authors": ["Davri", "nin0dev"],
                    "source": "favoriteAnything/index.tsx"
                },
                {
                    "name": "FileUpload",
                    "description": "Lets you use a configured file-hosting service for uploads.",
                    "authors": ["creations", "Key", "ScattrdBlade"],
                    "source": "fileUpload/index.tsx"
                },
                {
                    "name": "FindReply",
                    "description": "Jumps from a message to its earliest reply in the channel.",
                    "authors": ["newwares"],
                    "source": "findReply/index.tsx"
                },
                {
                    "name": "FixFileExtensions",
                    "description": "Normalizes supported attachment extensions where possible.",
                    "authors": ["thororen"],
                    "source": "fixFileExtensions/index.tsx"
                },
                {
                    "name": "FollowVoiceUser",
                    "description": "Adds an option to follow a friend between voice channels.",
                    "authors": ["TheArmagan"]
                },
                {
                    "name": "FontLoader",
                    "description": "Loads a typeface from Google Fonts.",
                    "authors": ["vMohammad"],
                    "source": "fontLoader/index.tsx"
                },
                {
                    "name": "FrequentQuickSwitcher",
                    "description": "Prioritizes your frequently used channels in the quick switcher.",
                    "authors": ["Samwich"],
                    "source": "frequentQuickSwitcher/index.tsx"
                },
                {
                    "name": "FriendCodes",
                    "description": "Generates codes that you can share to make adding friends easier.",
                    "authors": ["HypedDomi"],
                    "source": "friendCodes/index.tsx"
                },
                {
                    "name": "FriendshipRanks",
                    "description": "Shows how long you’ve been friends using profile badges.",
                    "authors": ["Samwich", "luca.beyer"],
                    "source": "friendshipRanks/index.tsx"
                },
                {
                    "name": "FriendTags",
                    "description": "Adds labels you can use to find friends in the quick switcher.",
                    "authors": ["Samwich"],
                    "source": "friendTags/index.tsx"
                },
                {
                    "name": "FullVCPFP",
                    "description": "Enlarges profile pictures to fill their voice call tiles.",
                    "authors": ["mochie"],
                    "source": "fullVcPfp/index.tsx"
                },
                {
                    "name": "Ghosted",
                    "description": "Adds a ghost icon to some unanswered DMs.",
                    "authors": ["Vei", "sadan", "justjxke", "i am me"],
                    "source": "ghosted/index.tsx"
                },
                {
                    "name": "GifCollections",
                    "description": "Organizes GIFs into named collections.",
                    "authors": ["creations"],
                    "source": "gifCollections/index.tsx"
                },
                {
                    "name": "GifMaker",
                    "description": "Creates captioned GIFs from media in messages or the picker.",
                    "authors": ["Leon135", "Benjii"],
                    "source": "gifMaker/index.tsx"
                },
                {
                    "name": "GitHubRepos",
                    "description": "Displays public GitHub repositories on linked profiles.",
                    "authors": ["talhakf", "Panniku", "Benjii"],
                    "source": "githubRepos/index.tsx"
                },
                {
                    "name": "GlobalBadges",
                    "description": "Displays badges from supported Discord client mods.",
                    "authors": ["HypedDomi", "wolfieeeeeeee", "thororen", "August (auggeeo)"],
                    "source": "globalBadges/index.tsx"
                },
                {
                    "name": "GoogleThat",
                    "description": "Adds a command for sharing a search-engine link.",
                    "authors": ["Samwich", "krystalskullofficial"],
                    "source": "googleThat/index.tsx"
                },
                {
                    "name": "GuildPickerDumper",
                    "description": "Adds a menu for saving the emojis and stickers in a server’s picker.",
                    "authors": ["Cortex", "Samwich", "synthxcx", "thororen"],
                    "source": "guildPickerDumper/index.tsx"
                },
                {
                    "name": "HeaderBarAPI",
                    "description": "Lets plugins add controls to the header and channel toolbar.",
                    "authors": ["prism"],
                    "source": "_api/headerBar.ts"
                },
                {
                    "name": "HideChatButtons",
                    "description": "Lets you hide selected buttons around the message composer.",
                    "authors": ["i am me"],
                    "source": "hideChatButtons/index.tsx"
                },
                {
                    "name": "HideMessages",
                    "description": "Temporarily removes selected messages or DMs from your view.",
                    "authors": ["yash"],
                    "source": "hideMessages/index.tsx"
                },
                {
                    "name": "HideServers",
                    "description": "Hides selected servers in the sidebar and quick switcher.",
                    "authors": ["bep", "Panniku"],
                    "source": "hideServers/index.tsx"
                },
                {
                    "name": "HomeTyping",
                    "description": "Uses the Home button to show when someone is typing in your DMs.",
                    "authors": ["Samwich"],
                    "source": "homeTyping/index.tsx"
                },
                {
                    "name": "HopOn",
                    "description": "Automatically opens a configured link when chat activity matches a rule.",
                    "authors": ["lillith <3"],
                    "source": "hopOn/index.tsx"
                },
                {
                    "name": "Husk",
                    "description": "Adds a customizable emoji button.",
                    "authors": ["nin0dev"],
                    "source": "husk/index.tsx"
                },
                {
                    "name": "IconViewer",
                    "description": "Adds a settings view for previewing Discord’s icons.",
                    "authors": ["i am me"],
                    "source": "iconViewer/index.tsx"
                },
                {
                    "name": "IdleAutoRestart",
                    "description": "Restarts the client after inactivity and avoids interrupting voice calls.",
                    "authors": ["SteelTech"],
                    "source": "idleAutoRestart/index.tsx"
                },
                {
                    "name": "IgnoreCalls",
                    "description": "Silences calls from selected accounts or group DMs.",
                    "authors": ["TheArmagan", "thororen"],
                    "source": "ignoreCalls/index.tsx"
                },
                {
                    "name": "Ingtoninator",
                    "description": "Playfully adds an “ington” ending to a word in your draft.",
                    "authors": ["zyqunix", "BioTomateDE"],
                    "source": "ingtoninator/index.tsx"
                },
                {
                    "name": "InRole",
                    "description": "Shows which members have a particular server role.",
                    "authors": ["nin0dev"],
                    "source": "inRole/index.tsx"
                },
                {
                    "name": "InstantScreenshare",
                    "description": "Starts screen sharing automatically when you join a voice channel.",
                    "authors": ["HAHALOSAH", "thororen", "mja00"],
                    "source": "instantScreenshare/index.tsx"
                },
                {
                    "name": "InvisibleChat",
                    "description": "Provides encrypted messaging for compatible clients.",
                    "authors": ["Samm-Cheese"],
                    "source": "invisibleChat.desktop/index.tsx"
                },
                {
                    "name": "InviteDefaults",
                    "description": "Lets you choose defaults for invites you create.",
                    "authors": ["VillainsRule"],
                    "source": "inviteDefaults/index.ts"
                },
                {
                    "name": "IRememberYou",
                    "description": "Keeps a local record of users and servers you’ve interacted with.",
                    "authors": ["zoodogood", "Key", "_.tt"],
                    "source": "iRememberYou/index.tsx"
                },
                {
                    "name": "JumpTo",
                    "description": "Adds menu actions for jumping to the start or end of a conversation.",
                    "authors": ["Samwich", "thororen"],
                    "source": "jumpTo/index.tsx"
                },
                {
                    "name": "KeyboardNavigation",
                    "description": "Adds keyboard controls for navigating the interface.",
                    "authors": ["Ethan"],
                    "source": "keyboardNavigation/index.tsx"
                },
                {
                    "name": "KeyboardSounds",
                    "description": "Adds configurable sounds as you type.",
                    "authors": ["HypedDomi", "Etorix"],
                    "source": "keyboardSounds/index.ts"
                },
                {
                    "name": "KeywordNotify",
                    "description": "Notifies you when a message in your client matches a configured word or pattern.",
                    "authors": ["camila314", "x3rt", "benjas333"],
                    "source": "keywordNotify/index.tsx"
                },
                {
                    "name": "LastActive",
                    "description": "Finds a user’s latest message available in the current channel or server.",
                    "authors": ["Crxa"],
                    "source": "lastActive/index.tsx"
                },
                {
                    "name": "LimitlessScreenshare",
                    "description": "Adds sliders for screen-share resolution and frame rate.",
                    "authors": ["KawaiianPizza"],
                    "source": "limitlessScreenshare/index.tsx"
                },
                {
                    "name": "LoginWithQR",
                    "description": "Adds a QR-based sign-in flow for another device.",
                    "authors": ["Nexpid"]
                },
                {
                    "name": "MarkdownTables",
                    "description": "Renders Markdown tables directly inside messages.",
                    "authors": ["kiniyaku"],
                    "source": "markdownTables/index.tsx"
                },
                {
                    "name": "MediaPlaybackSpeed",
                    "description": "Controls the playback speed of media previews.",
                    "authors": ["D3SOX"],
                    "source": "mediaPlaybackSpeed/index.tsx"
                },
                {
                    "name": "MessageBurst",
                    "description": "Combines consecutive outgoing messages sent within a short interval.",
                    "authors": ["port"],
                    "source": "messageBurst/index.ts"
                },
                {
                    "name": "MessageColors",
                    "description": "Displays the corresponding color for color codes in chat.",
                    "authors": ["Hen"],
                    "source": "messageColors/index.tsx"
                },
                {
                    "name": "MessageFetchTimer",
                    "description": "Shows how long the client took to load messages for a channel.",
                    "authors": ["GroupXyz"],
                    "source": "messageFetchTimer/index.tsx"
                },
                {
                    "name": "MessageLinkTooltip",
                    "description": "Previews a linked, replied-to, or forwarded message when you hover over it.",
                    "authors": ["Kyuuhachi"],
                    "source": "messageLinkTooltip/index.tsx"
                },
                {
                    "name": "MessageLoggerEnhanced",
                    "description": "Extends deleted and edited message logging with revision history and additional indicators.",
                    "authors": ["Syncxv", "Key"]
                },
                {
                    "name": "MessageNotifier",
                    "description": "Shows a notification when a selected user sends a message your client receives.",
                    "authors": ["cassie", "mochie"],
                    "source": "messageNotifier/index.ts"
                },
                {
                    "name": "MessagePeek",
                    "description": "Adds recent message previews and timestamps to the DM list.",
                    "authors": ["prism", "justjxke"],
                    "source": "messagePeek/index.tsx"
                },
                {
                    "name": "MessageTranslate",
                    "description": "Translates incoming messages with per-channel controls and cached results.",
                    "authors": ["creations"],
                    "source": "messageTranslate/index.tsx"
                },
                {
                    "name": "MicLoopbackTester",
                    "description": "Adds a shortcut for listening back to your microphone.",
                    "authors": ["Benjii"],
                    "source": "micLoopbackTester/index.tsx"
                },
                {
                    "name": "MiddleClickTweaks",
                    "description": "Customizes how middle-click works when opening links or pasting.",
                    "authors": ["Etorix", "korzi"],
                    "source": "middleClickTweaks/index.ts"
                },
                {
                    "name": "MoreCommands",
                    "description": "Adds extra commands for common actions and playful chat effects.",
                    "authors": ["ArjixWasTaken", "Amy", "Samu", "zyqunix", "Shady Goat", "thororen", "Korbo", "verticalsync.", "Samwich", "Fafa", "Jacob.Tm", "voidbbg"],
                    "source": "moreCommands/index.ts"
                },
                {
                    "name": "MoreStickers",
                    "description": "Adds sticker packs from supported external services.",
                    "authors": ["Leko", "ArjixWasTaken"],
                    "source": "moreStickers.desktop/index.tsx"
                },
                {
                    "name": "MoreUserTags",
                    "description": "Adds labels for roles such as moderators, admins, and webhooks.",
                    "authors": ["Cynosphere", "sunnie", "RyanCaoDev", "LordElias", "AutumnVN", "Hen", "meowabyte"],
                    "source": "moreUserTags/index.tsx"
                },
                {
                    "name": "Moyai",
                    "description": "Plays a sound when the moyai emoji appears in your current channel.",
                    "authors": ["Megumin", "Nuckyz"],
                    "source": "moyai/index.ts"
                },
                {
                    "name": "MusicControls",
                    "description": "Shows playback controls and lyrics for supported music services.",
                    "authors": ["V", "afn", "KraXen72", "Av32000", "nin0dev", "thororen", "vMohammad", "Joona"],
                    "source": "musicControls/index.tsx"
                },
                {
                    "name": "NeverPausePreviews",
                    "description": "Keeps stream and picture-in-picture previews playing when Discord loses focus.",
                    "authors": ["vappstar"],
                    "source": "neverPausePreviews/index.tsx"
                },
                {
                    "name": "NewPluginsManager",
                    "description": "Notifies you when new Equicord plugins become available.",
                    "authors": ["Sqaaakoi"],
                    "source": "newPluginsManager/index.tsx"
                },
                {
                    "name": "NoNitroUpsell",
                    "description": "Hides Nitro upgrade prompts in the interface.",
                    "authors": ["thororen"],
                    "source": "noNitroUpsell/index.ts"
                },
                {
                    "name": "NoPushToTalk",
                    "description": "Changes the client’s behavior in channels that enforce push-to-talk.",
                    "authors": ["omaw"]
                },
                {
                    "name": "NormalizeMessageLinks",
                    "description": "Converts Discord testing-client message links to standard Discord links.",
                    "authors": ["bb010g"],
                    "source": "normalizeMessageLinks/index.ts"
                },
                {
                    "name": "NoRoleHeaders",
                    "description": "Shows the server member list without role headings.",
                    "authors": ["Samwich"],
                    "source": "noRoleHeaders/index.ts"
                },
                {
                    "name": "NoRPC",
                    "description": "Turns off the local Discord Rich Presence server.",
                    "authors": ["Cynosphere"],
                    "source": "noRPC.discordDesktop/index.ts"
                },
                {
                    "name": "NotificationTitle",
                    "description": "Adds more context to desktop notification titles.",
                    "authors": ["Kyuuhachi"],
                    "source": "notificationTitle.discordDesktop/index.tsx"
                },
                {
                    "name": "OpenInMpv",
                    "description": "Adds an option to play videos and embeds in mpv.",
                    "authors": ["greyxp1"],
                    "source": "openInMpv/index.tsx"
                },
                {
                    "name": "OrbolayBridge",
                    "description": "Connects the client to the Orbolay overlay.",
                    "authors": ["SpikeHD"],
                    "source": "orbolayBridge/index.tsx"
                },
                {
                    "name": "PartyMode",
                    "description": "Keeps the Party Mode interface effect available.",
                    "authors": ["UwU"],
                    "source": "partyMode/index.ts"
                },
                {
                    "name": "PingNotifications",
                    "description": "Formats mention alerts and adds controls for their notifications.",
                    "authors": ["smuki"],
                    "source": "pingNotifications/index.tsx"
                },
                {
                    "name": "PinIcon",
                    "description": "Labels pinned messages with a small icon.",
                    "authors": ["i am me"],
                    "source": "pinIcon/index.tsx"
                },
                {
                    "name": "PolishWording",
                    "description": "Applies configurable wording and grammar adjustments to drafts.",
                    "authors": ["Samwich", "WKoA"],
                    "source": "polishWording/index.ts"
                },
                {
                    "name": "ProfileCollectionsAPI",
                    "description": "Lets plugins add collections to a user profile.",
                    "authors": ["thororen"],
                    "source": "_api/profileCollections.ts"
                },
                {
                    "name": "ProfileSectionsAPI",
                    "description": "Lets plugins add new information sections to profiles.",
                    "authors": ["thororen"],
                    "source": "_api/profileSections.ts"
                },
                {
                    "name": "ProfileSets",
                    "description": "Saves and restores profile presets.",
                    "authors": ["omaw", "justjxke"],
                    "source": "profileSets/index.tsx"
                },
                {
                    "name": "Questify",
                    "description": "Changes how Discord Quests are displayed in the interface.",
                    "authors": ["Etorix"],
                    "source": "questify/index.tsx"
                },
                {
                    "name": "QuickThemeSwitcher",
                    "description": "Lets you switch between saved themes with keyboard shortcuts.",
                    "authors": ["prism"],
                    "source": "quickThemeSwitcher.discordDesktop/index.tsx"
                },
                {
                    "name": "Quoter",
                    "description": "Turns a selected Discord message into a shareable quote image.",
                    "authors": ["Samwich", "thororen", "neoarz", "prism"],
                    "source": "quoter/index.tsx"
                },
                {
                    "name": "RandomVoice",
                    "description": "Adds a button for choosing a voice channel at random.",
                    "authors": ["xijexo", "omaw", "thororen"],
                    "source": "randomVoice/index.tsx"
                },
                {
                    "name": "ReactionTimestamps",
                    "description": "Shows when reactions were added in the reaction view.",
                    "authors": ["Kurt"],
                    "source": "reactionTimestamps/index.tsx"
                },
                {
                    "name": "RecentDMSwitcher",
                    "description": "Cycles through your most recently used direct messages.",
                    "authors": ["mmeta"],
                    "source": "recentDMSwitcher/index.tsx"
                },
                {
                    "name": "RemixRevived",
                    "description": "Restores Discord’s Remix image editor on desktop.",
                    "authors": ["MrDiamond", "meowabyte"],
                    "source": "remix/index.tsx"
                },
                {
                    "name": "RepeatMessages",
                    "description": "Adds a menu action for reusing an existing message.",
                    "authors": ["✨Tolgchu✨", "thororen"],
                    "source": "repeatMessages/index.tsx"
                },
                {
                    "name": "ReplyPingControl",
                    "description": "Lets you set exceptions for when replies should ping you.",
                    "authors": ["ant0n", "MrDiamond", "Key"],
                    "source": "replyPingControl/index.ts"
                },
                {
                    "name": "RichMagnetLinks",
                    "description": "Displays formatted previews for magnet links.",
                    "authors": ["cassie", "mochie", "secp192k1"],
                    "source": "richMagnetLinks/index.tsx"
                },
                {
                    "name": "RichPresence",
                    "description": "Combines profile activity from supported games, music, and media services.",
                    "authors": ["vMohammad", "AutumnVN", "Crxa", "SerStars", "ZcraftElite", "qouesm", "RyanCaoDev", "Prince527", "creations", "Star123451", "dev0xz02"],
                    "source": "richPresence/index.tsx"
                },
                {
                    "name": "RPCEditor",
                    "description": "Lets you edit the content and type of a Rich Presence card.",
                    "authors": ["nyako", "nin0dev"],
                    "source": "rpcEditor/index.tsx"
                },
                {
                    "name": "SaveFavoriteGIFs",
                    "description": "Exports the URLs of your favorite GIFs.",
                    "authors": ["thororen"],
                    "source": "saveFavoriteGIFs/index.tsx"
                },
                {
                    "name": "ScheduledMessages",
                    "description": "Lets you schedule a message to send later.",
                    "authors": ["mmeta", "prism"],
                    "source": "scheduledMessages/index.tsx"
                },
                {
                    "name": "ScreenRecorder",
                    "description": "Adds a screen recording tool with an option to attach the recording in chat.",
                    "authors": ["AutumnVN"],
                    "source": "screenRecorder.equibop/index.tsx"
                },
                {
                    "name": "SearchFix",
                    "description": "Addresses a client error that can interrupt message search.",
                    "authors": ["Jaxx"],
                    "source": "searchFix/index.tsx"
                },
                {
                    "name": "SedEnhanced",
                    "description": "Adds more options to Discord’s text substitution feature.",
                    "authors": ["dawn", "Willow", "kat"],
                    "source": "sedEnhanced/index.ts"
                },
                {
                    "name": "SekaiStickers",
                    "description": "Adds a built-in selection of Sekai stickers.",
                    "authors": ["Mai"],
                    "source": "sekaiStickers/index.tsx"
                },
                {
                    "name": "ServerSearch",
                    "description": "Adds a search field for finding servers you already belong to.",
                    "authors": ["camila314"],
                    "source": "serverSearch/index.tsx"
                },
                {
                    "name": "ShowBadgesInChat",
                    "description": "Displays a message author’s badges beside their name.",
                    "authors": ["Inbestigator", "krystalskullofficial"],
                    "source": "showBadgesInChat/index.tsx"
                },
                {
                    "name": "ShowMessageEmbeds",
                    "description": "Adds a message menu action for displaying its link preview.",
                    "authors": ["Suffocate"],
                    "source": "showMessageEmbeds/index.tsx"
                },
                {
                    "name": "ShowResourceChannels",
                    "description": "Makes accessible resource channels easier to find in the channel list.",
                    "authors": ["VillainsRule"],
                    "source": "showResourceChannels/index.ts"
                },
                {
                    "name": "ShowRolesInChat",
                    "description": "Shows a user’s highest role by their messages and lets you hide individual roles.",
                    "authors": ["luca.beyer"],
                    "source": "showRolesInChat/index.tsx"
                },
                {
                    "name": "ShowSongName",
                    "description": "Prioritizes the track title in Spotify presence.",
                    "authors": ["prism"],
                    "source": "showSongName/index.tsx"
                },
                {
                    "name": "SidebarChat",
                    "description": "Opens another channel or DM alongside your current view.",
                    "authors": ["Joona", "justjxke"],
                    "source": "sidebarChat/index.tsx"
                },
                {
                    "name": "Signature",
                    "description": "Adds a configurable signature to messages.",
                    "authors": ["V", "rini", "Im_Banana", "krystalskullofficial"],
                    "source": "signature/index.tsx"
                },
                {
                    "name": "SilenceUsers",
                    "description": "Silences mention alerts from selected accounts.",
                    "authors": ["DKA"],
                    "source": "silenceUsers/index.ts"
                },
                {
                    "name": "Snowfall",
                    "description": "Adds a snow animation to the client.",
                    "authors": ["ZcraftElite", "square"],
                    "source": "snowfall/index.tsx"
                },
                {
                    "name": "SongLink",
                    "description": "Displays links to other streaming platforms below a song link.",
                    "authors": ["nin0dev", "NassCT"],
                    "source": "songLink.desktop/index.tsx"
                },
                {
                    "name": "SongSpotlight",
                    "description": "Lets you feature songs on your profile.",
                    "authors": ["Nexpid"],
                    "source": "songSpotlight.desktop/index.tsx"
                },
                {
                    "name": "SplitLargeMessages",
                    "description": "Splits long drafts into messages that fit Discord’s size limit.",
                    "authors": ["Reycko", "justjxke"],
                    "source": "splitLargeMessages/index.ts"
                },
                {
                    "name": "StatusPresets",
                    "description": "Saves status messages to reuse later.",
                    "authors": ["i am me"],
                    "source": "statusPresets/index.tsx"
                },
                {
                    "name": "StatusWhileActive",
                    "description": "Changes your presence automatically while you’re in voice.",
                    "authors": ["smuki"],
                    "source": "statusWhileActive.desktop/index.ts"
                },
                {
                    "name": "SteamStatusSync",
                    "description": "Synchronizes your presence with your configured Steam status.",
                    "authors": ["niko"],
                    "source": "steamStatusSync/index.tsx"
                },
                {
                    "name": "StickerBlocker",
                    "description": "Hides stickers you don’t want displayed in chat.",
                    "authors": ["Samwich"],
                    "source": "stickerBlocker/index.tsx"
                },
                {
                    "name": "StopAutoUnread",
                    "description": "Keeps Discord from changing a channel to all-message notifications automatically.",
                    "authors": ["sobakintech"],
                    "source": "stopAutoUnread/index.ts"
                },
                {
                    "name": "Streaks",
                    "description": "Shows when you’ve exchanged DMs with a user on consecutive days.",
                    "authors": ["Moowi", "thororen"],
                    "source": "streaks/index.tsx"
                },
                {
                    "name": "StreamingCodecDisabler",
                    "description": "Lets you disable selected video codecs for cameras and screen shares.",
                    "authors": ["davidkra230"],
                    "source": "streamingCodecDisabler/index.ts"
                },
                {
                    "name": "SurfaceClassesAPI",
                    "description": "Provides a shared way to mark Discord layout areas for extensions and themes.",
                    "authors": ["Benjii"],
                    "source": "_api/surfaceClasses.ts"
                },
                {
                    "name": "TalkInReverse",
                    "description": "Reverses the text in a message draft.",
                    "authors": ["✨Tolgchu✨"],
                    "source": "talkInReverse/index.tsx"
                },
                {
                    "name": "ThemeLibrary",
                    "description": "Adds a browsable collection of compatible client themes.",
                    "authors": ["Fafa"],
                    "source": "themeLibrary/index.tsx"
                },
                {
                    "name": "TidalEmbeds",
                    "description": "Adds playable previews for TIDAL track links.",
                    "authors": ["vMohammad"],
                    "source": "tidalEmbeds/index.tsx"
                },
                {
                    "name": "Timezones",
                    "description": "Shows shared local time on profiles and in message headers.",
                    "authors": ["Syncxv", "creations"],
                    "source": "timezones/index.tsx"
                },
                {
                    "name": "Title",
                    "description": "Changes the prefix in Discord’s window title.",
                    "authors": ["Kyuuhachi"],
                    "source": "title/index.ts"
                },
                {
                    "name": "ToastNotifications",
                    "description": "Shows configurable in-client alerts for conversations.",
                    "authors": ["Skully", "Ethan", "Buzzy"],
                    "source": "toastNotifications/index.tsx"
                },
                {
                    "name": "ToggleVideoBind",
                    "description": "Adds a configurable webcam toggle shortcut.",
                    "authors": ["mochie"],
                    "source": "toggleVideoBind/index.ts"
                },
                {
                    "name": "ToneIndicators",
                    "description": "Adds tooltips that explain tone markers in messages.",
                    "authors": ["justjxke"],
                    "source": "toneIndicators/index.tsx"
                },
                {
                    "name": "Translate+",
                    "description": "Extends message translation with additional stylized language options.",
                    "authors": ["V", "Prince527"],
                    "source": "translatePlus/index.tsx"
                },
                {
                    "name": "TriviaAI",
                    "description": "Adds AI-assisted answers to trivia questions.",
                    "authors": ["yash"],
                    "source": "triviaAI/index.tsx"
                },
                {
                    "name": "UnitConverter",
                    "description": "Converts between metric and imperial measurements.",
                    "authors": ["sadan"],
                    "source": "unitConverter/index.tsx"
                },
                {
                    "name": "UniversalMention",
                    "description": "Extends mentions beyond users normally selectable in a channel.",
                    "authors": ["justjxke"]
                },
                {
                    "name": "UnlimitedAccounts",
                    "description": "Increases the number of profiles the account switcher can store.",
                    "authors": ["thororen"],
                    "source": "unlimitedAccounts/index.ts"
                },
                {
                    "name": "UnreadCountBadge",
                    "description": "Shows unread message counts beside channels.",
                    "authors": ["Joona"],
                    "source": "unreadBadgeCount/index.tsx"
                },
                {
                    "name": "UrlHighlighter",
                    "description": "Highlights links that match patterns you set.",
                    "authors": ["prism"],
                    "source": "urlHighlighter/index.tsx"
                },
                {
                    "name": "UserAreaAPI",
                    "description": "Lets plugins add controls near your account and voice buttons.",
                    "authors": ["prism"],
                    "source": "_api/userArea.ts"
                },
                {
                    "name": "UserPFP",
                    "description": "Applies local static or animated profile pictures.",
                    "authors": ["Nexpid", "thororen", "soap phia", "sketchmyname"],
                    "source": "userpfp/index.tsx"
                },
                {
                    "name": "UserpluginInstaller",
                    "description": "Adds a developer tool for installing local user plugins.",
                    "authors": ["nin0dev"],
                    "source": "userpluginInstaller.dev/index.tsx"
                },
                {
                    "name": "VCPanelSettings",
                    "description": "Opens common voice settings from the voice panel.",
                    "authors": ["nin0dev"],
                    "source": "vcPanelSettings/index.tsx"
                },
                {
                    "name": "VoiceButtons",
                    "description": "Adds shortcuts for DMs and voice controls to the call panel.",
                    "authors": ["nicola02nb", "omaw"],
                    "source": "voiceButtons/index.tsx"
                },
                {
                    "name": "VoiceChannelLog",
                    "description": "Records activity such as joins, leaves, and camera changes in voice channels.",
                    "authors": ["Sqaaakoi", "thororen", "verticalsync.", "Moxxie", "fres", "Amy"]
                },
                {
                    "name": "VoiceChatUtilities",
                    "description": "Provides bulk moderation actions for voice channels.",
                    "authors": ["D3SOX", "nickwoah"]
                },
                {
                    "name": "VoiceJoinMessages",
                    "description": "Displays local notices when friends join voice channels.",
                    "authors": ["Sqaaakoi", "thororen"],
                    "source": "voiceJoinMessages/index.ts"
                },
                {
                    "name": "VoiceMessagesInBackground",
                    "description": "Keeps a voice attachment playing while you browse other chats.",
                    "authors": ["ELJoOker"],
                    "source": "voiceMessagesInBackground/index.tsx"
                },
                {
                    "name": "VoiceMessageTranscriber",
                    "description": "Uses Whisper on your device to transcribe voice messages.",
                    "authors": ["sunnie", "_.tt"],
                    "source": "voiceMessageTranscriber.desktop/index.tsx"
                },
                {
                    "name": "VoiceRejoin",
                    "description": "Returns to your previous voice call when Discord restarts.",
                    "authors": ["omaw", "Key"],
                    "source": "voiceRejoin/index.tsx"
                },
                {
                    "name": "VoiceStats",
                    "description": "Displays how much time you’ve spent in voice with each user.",
                    "authors": ["Moowi"],
                    "source": "voiceStats/index.tsx"
                },
                {
                    "name": "WaitForSlot",
                    "description": "Joins a full voice channel when a spot becomes available.",
                    "authors": ["omaw", "prism"],
                    "source": "waitForSlot/index.tsx"
                },
                {
                    "name": "WebpackTarball",
                    "description": "Packages the client’s loaded JavaScript modules for local inspection.",
                    "authors": ["Kyuuhachi"],
                    "source": "webpackTarball/index.tsx"
                },
                {
                    "name": "WhitelistedEmojis",
                    "description": "Only displays emojis you’ve allowed in your settings.",
                    "authors": ["creations"],
                    "source": "whitelistedEmojis/index.tsx"
                },
                {
                    "name": "WhosWatching",
                    "description": "Shows who’s viewing your stream in the voice interface.",
                    "authors": ["fres", "thororen"],
                    "source": "whosWatching/index.tsx"
                },
                {
                    "name": "WigglyText",
                    "description": "Adds an animated Markdown text style.",
                    "authors": ["Nexpid"],
                    "source": "wigglyText/index.tsx"
                },
                {
                    "name": "WriteUpperCase",
                    "description": "Capitalizes the first letter of sentences in the composer.",
                    "authors": ["Samwich", "krystalskullofficial"],
                    "source": "writeUpperCase/index.ts"
                },
                {
                    "name": "ZipPreview",
                    "description": "Lists files inside a ZIP attachment directly in chat.",
                    "authors": ["justjxke"],
                    "source": "zipPreview/index.tsx"
                }
            ]
        },
        {
            "id": "illegalcord",
            "name": "Illegalcord",
            "directory": "illegalcordplugins",
            "entries": [
                {
                    "name": "1FA",
                    "description": "Hides the client’s warning about moderation actions that require two-factor authentication.",
                    "authors": ["Death"],
                    "source": "2FA HIder/index.tsx"
                },
                {
                    "name": "AnonLi",
                    "description": "Adds an upload option that encrypts files for Anon.li Drop.",
                    "authors": ["irritably"],
                    "source": "AnonLiDrop/index.tsx"
                },
                {
                    "name": "AutoModBypass",
                    "description": "Changes outgoing text as part of a moderation-evasion feature.",
                    "authors": ["irritably"]
                },
                {
                    "name": "BadgeSelector",
                    "description": "Customizes which badges appear locally on profiles.",
                    "authors": [".q1", "Jelly", "Sami"],
                    "source": "BadgesSelector/index.tsx"
                },
                {
                    "name": "BetterMicrophone",
                    "description": "Adds microphone tuning options beyond Discord’s standard controls.",
                    "authors": ["phil"],
                    "source": "betterMicrophone.desktop/index.tsx"
                },
                {
                    "name": "BetterScreenshare",
                    "description": "Adds more controls for screen share quality and behavior.",
                    "authors": ["phil"],
                    "source": "betterScreenshare.desktop/index.tsx"
                },
                {
                    "name": "BoostCounts",
                    "description": "Displays the number of boosts associated with each server booster.",
                    "authors": ["Raf"]
                },
                {
                    "name": "ClanSwitcher",
                    "description": "Automatically rotates the clan tag on a Discord profile.",
                    "authors": ["irritably"]
                },
                {
                    "name": "ClientDiagnostics",
                    "description": "Monitors client responsiveness and memory use and measures plugin performance.",
                    "authors": ["irritably"],
                    "source": "ClientDiagnostics/index.tsx"
                },
                {
                    "name": "ClientIcon",
                    "description": "Changes the icon shown in the desktop taskbar or Linux launcher.",
                    "authors": ["irritably"],
                    "source": "ClientIcon.desktop/index.tsx"
                },
                {
                    "name": "ConfigEditor",
                    "description": "Edits local configuration, creates named backups, and cleans up old plugin settings.",
                    "authors": ["irritably"],
                    "source": "configEditor.desktop/index.tsx"
                },
                {
                    "name": "ConsoleCleaner",
                    "description": "Filters repetitive logs and groups duplicates in the console.",
                    "authors": ["irritably"],
                    "source": "ConsoleCleaner/index.tsx"
                },
                {
                    "name": "CrashHandlerEnhanced",
                    "description": "Adds a recovery screen with crash reporting and support information.",
                    "authors": ["irritably"],
                    "source": "crashHandlerEnhanched/index.tsx"
                },
                {
                    "name": "CustomDNS",
                    "description": "Lets you choose a DNS resolver for Discord’s hostnames.",
                    "authors": ["irritably"],
                    "source": "CustomDNS/index.tsx"
                },
                {
                    "name": "CustomStream-Preview",
                    "description": "Uses images or a slideshow for your own stream preview.",
                    "authors": ["TopQ"],
                    "source": "customStream/index.tsx"
                },
                {
                    "name": "DetectBlock",
                    "description": "Flags accounts that have blocked you when they appear in shared calls or conversations.",
                    "authors": ["justjxke", "irritably"]
                },
                {
                    "name": "DisableAnimations",
                    "description": "Turns off many animations across the Discord interface.",
                    "authors": ["S€th"],
                    "source": "disableAnimations/index.ts"
                },
                {
                    "name": "DiscordCleaner",
                    "description": "Clears old Discord caches, logs, and temporary files.",
                    "authors": ["irritably"],
                    "source": "DiscordCleaner.desktop/index.tsx"
                },
                {
                    "name": "DiscordHardened",
                    "description": "Adds privacy controls and lets you restrict selected Electron permissions.",
                    "authors": ["irritably"],
                    "source": "DiscordHardened/index.ts"
                },
                {
                    "name": "DiscordLock",
                    "description": "Lets you lock the Discord interface after inactivity or when opening selected conversations.",
                    "authors": ["vejcowski"],
                    "source": "DiscordLock/index.ts"
                },
                {
                    "name": "DontLimitMe",
                    "description": "Changes the behavior of the client’s outgoing message queue.",
                    "authors": ["Death"]
                },
                {
                    "name": "EmbeddedURLs",
                    "description": "Turns supported social-media links into inline post or video previews.",
                    "authors": ["Dadian1"],
                    "source": "embeddedURLs/index.ts"
                },
                {
                    "name": "ExpandedWidgets",
                    "description": "Expands the choices for game widgets on your profile.",
                    "authors": ["sadie"],
                    "source": "expandedWidgets/index.tsx"
                },
                {
                    "name": "FakeMuteAndDeafen",
                    "description": "Changes the displayed microphone or audio status independently of actual audio.",
                    "authors": ["feelslove"]
                },
                {
                    "name": "FastGifPicker",
                    "description": "Speeds up the picker with smaller previews and controlled GIF loading.",
                    "authors": ["irritably"],
                    "source": "FastGifPicker/index.tsx"
                },
                {
                    "name": "FloeP2PService",
                    "description": "Adds peer-to-peer file and folder sharing through Floe.",
                    "authors": ["irritably"],
                    "source": "FloeP2PService.desktop/index.tsx"
                },
                {
                    "name": "FollowUser",
                    "description": "Adds an account-following feature in voice channels.",
                    "authors": ["D3SOX"]
                },
                {
                    "name": "GatewayLogger",
                    "description": "Displays Discord gateway events in the developer console.",
                    "authors": ["zastix", "Death"],
                    "source": "gatewayLogger/index.tsx"
                },
                {
                    "name": "GhostClient",
                    "description": "Reduces visible signs of client modifications in activity and captures.",
                    "authors": ["irritably"]
                },
                {
                    "name": "GhostSelfbot",
                    "description": "Integrates an external tool for automated account actions.",
                    "authors": ["irritably"]
                },
                {
                    "name": "GpuBinder",
                    "description": "Keeps Discord assigned to a chosen GPU on Windows.",
                    "authors": ["unclide"],
                    "source": "vencord-gpubinder-main/index.ts"
                },
                {
                    "name": "Hisako's Optimizations",
                    "description": "Reduces motion in typing indicators and other interface transitions.",
                    "authors": ["irritably"],
                    "source": "Hisako's Optimizations/index.tsx"
                },
                {
                    "name": "IGP",
                    "description": "Adds PGP-based message encryption to the client.",
                    "authors": ["irritably"],
                    "source": "IGP/index.tsx"
                },
                {
                    "name": "IllegalcordAnnouncements",
                    "description": "Displays project announcements from Telegram and GitHub.",
                    "authors": ["irritably"],
                    "source": "IllegalcordAnnouncements/index.tsx"
                },
                {
                    "name": "IllegalcordDynamicIsland",
                    "description": "Adds a floating status area for media, calls, screen sharing, and notifications.",
                    "authors": ["irritably"],
                    "source": "IllegalcordDynamicIsland/index.tsx"
                },
                {
                    "name": "IllegalcordEasterEgg",
                    "description": "Adds alternate loading messages and colored developer names in voice channels.",
                    "authors": ["irritably"],
                    "source": "illegalcordEasterEgg/index.ts"
                },
                {
                    "name": "IllegalcordTutorial",
                    "description": "Walks new users through the client’s features.",
                    "authors": ["irritably"],
                    "source": "IllegalcordTutorial/index.tsx"
                },
                {
                    "name": "IllegalMessageLogger",
                    "description": "Keeps a persistent history of edited and deleted messages.",
                    "authors": ["irritably"]
                },
                {
                    "name": "LarpCord",
                    "description": "Changes the local appearance of names, avatars, banners, and badges.",
                    "authors": ["irritably"],
                    "source": "LarpCord/index.tsx"
                },
                {
                    "name": "LegalWarnings",
                    "description": "Shows legal and responsible-use information for plugins.",
                    "authors": ["irritably"],
                    "source": "legalWarnings/index.tsx"
                },
                {
                    "name": "MassMention",
                    "description": "Provides bulk mentions across members of a server.",
                    "authors": ["irritably"]
                },
                {
                    "name": "MultiInstance",
                    "description": "Lets you open separate client windows with independent sessions.",
                    "authors": ["irritably"],
                    "source": "MultiInstance/index.tsx"
                },
                {
                    "name": "MutualScanner",
                    "description": "Collects local results about mutual connections across selected servers.",
                    "authors": ["clrxxo"]
                },
                {
                    "name": "NightcordPort",
                    "description": "Identifies features carried over from Nightcord and Testcord.",
                    "authors": ["irritably"],
                    "source": "NightcordPort/index.tsx"
                },
                {
                    "name": "NitroSniper",
                    "description": "Automates claiming gift links detected in messages.",
                    "authors": ["neoarz", "irritably"]
                },
                {
                    "name": "NitroSniper Nighty Ver",
                    "description": "Integrates automated gift redemption through an external account-automation tool.",
                    "authors": ["luxed"]
                },
                {
                    "name": "OpenOptimizer",
                    "description": "Reduces interface animation to make navigation feel more responsive.",
                    "authors": ["S€th"],
                    "source": "openOptimizer/index.ts"
                },
                {
                    "name": "OpSec",
                    "description": "Corrects draft text while preserving links, mentions, and code.",
                    "authors": ["Solace", "irritably"],
                    "source": "OpSec-Illegalcord/index.tsx"
                },
                {
                    "name": "OSINTToolkit",
                    "description": "Groups external lookup services for investigating accounts and identifiers.",
                    "authors": ["irritably"]
                },
                {
                    "name": "PhilsPluginLibrary",
                    "description": "Provides shared components used by plugins credited to phil.",
                    "authors": ["phil"],
                    "source": "philsPluginLibrary/index.tsx"
                },
                {
                    "name": "PlatformSpoofer",
                    "description": "Changes the device or platform reported by the client.",
                    "authors": ["dragalt_", "neoarz"]
                },
                {
                    "name": "PluginStars",
                    "description": "Lets you pin your favorite plugins at the top of the list.",
                    "authors": ["nightwielder23"],
                    "source": "PluginStars/index.tsx"
                },
                {
                    "name": "PresenceLab",
                    "description": "Provides a local dashboard for tracking presence sessions.",
                    "authors": ["clrxxo"]
                },
                {
                    "name": "PrivateSearchBrowser",
                    "description": "Opens a separate window for private web searches.",
                    "authors": ["irritably"],
                    "source": "PrivateSearchEngine.desktop/index.tsx"
                },
                {
                    "name": "RamOptimizer",
                    "description": "Reduces Electron’s memory footprint while Discord is in the background.",
                    "authors": ["irritably"],
                    "source": "RamOptimizer.desktop/index.ts"
                },
                {
                    "name": "ScamLinkDetector",
                    "description": "Warns about links that match the Discord AntiScam database.",
                    "authors": ["irritably"],
                    "source": "scamLinkDetector/index.tsx"
                },
                {
                    "name": "ScreenShareAlert",
                    "description": "Shows a desktop notification when screen sharing starts in voice.",
                    "authors": ["irritably"],
                    "source": "ScreenShareAlert/index.tsx"
                },
                {
                    "name": "SecureBookmarks",
                    "description": "Stores encrypted bookmarks to selected messages.",
                    "authors": ["irritably"],
                    "source": "SecureBookmarks/index.tsx"
                },
                {
                    "name": "Securecord",
                    "description": "Provides password-based message encryption for compatible clients.",
                    "authors": ["irritably"],
                    "source": "Securecord/index.tsx"
                },
                {
                    "name": "SecurecordOpossum",
                    "description": "Provides message encryption through the experimental BlazingOpossum implementation.",
                    "authors": ["irritably"],
                    "source": "SecurecordOpossum/index.tsx"
                },
                {
                    "name": "SecureZipper",
                    "description": "Encrypts selected attachments in 7z archives before uploading.",
                    "authors": ["irritably"],
                    "source": "SecureZipper/index.tsx"
                },
                {
                    "name": "SendTrail",
                    "description": "Tracks messages you send and lets you manage your own message history.",
                    "authors": ["clrxxo"],
                    "source": "sendTrail/index.tsx"
                },
                {
                    "name": "ServerBadges",
                    "description": "Alters how verification and partnership badges are displayed.",
                    "authors": ["tomfront"],
                    "source": "ServerBadges/index.tsx"
                },
                {
                    "name": "ServerCloner",
                    "description": "Replicates a server’s structure, including roles, channels, and permissions.",
                    "authors": ["Block"]
                },
                {
                    "name": "ShareClientConfig",
                    "description": "Exports a shareable configuration with sensitive values removed.",
                    "authors": ["irritably"],
                    "source": "shareClientConfig/index.tsx"
                },
                {
                    "name": "SilentDelete",
                    "description": "Changes how a deleted message appears in client-side history.",
                    "authors": ["Aurick", "appleflyer", "irritably"]
                },
                {
                    "name": "SilentEdit",
                    "description": "Changes the display of edited messages and their logging behavior.",
                    "authors": ["Aurick"]
                },
                {
                    "name": "SilentGroupCall",
                    "description": "Lets a group call start without ringing selected members.",
                    "authors": ["gandhistyle"],
                    "source": "Silentcall/index.tsx"
                },
                {
                    "name": "SoundcloudRPC",
                    "description": "Shares SoundCloud playback as Discord activity through WebNowPlaying.",
                    "authors": ["irritably"],
                    "source": "SoundcloudRPC.desktop/index.tsx"
                },
                {
                    "name": "SoundPad",
                    "description": "Plays locally selected audio through a virtual microphone.",
                    "authors": ["irritably"],
                    "source": "SoundPad/index.tsx"
                },
                {
                    "name": "StaffDetector",
                    "description": "Highlights staff presence in voice channels.",
                    "authors": ["irritably", "zFrxncesck1"]
                },
                {
                    "name": "Stalker",
                    "description": "Sends alerts based on a selected user’s visible activity.",
                    "authors": ["Reycko", "irritably"]
                },
                {
                    "name": "StatusCycler",
                    "description": "Rotates through saved status text and emojis on a schedule.",
                    "authors": ["irritably"],
                    "source": "statusCycler/index.tsx"
                },
                {
                    "name": "StereoInstaller",
                    "description": "Manages replacement components for Discord’s stereo voice feature.",
                    "authors": ["irritably"],
                    "source": "stereoInstaller.desktop/index.tsx"
                },
                {
                    "name": "StereoScreenshareAudio",
                    "description": "Enables stereo playback for supported screen share streams.",
                    "authors": ["Nerdwave"],
                    "source": "stereoScreenshareAudio/index.ts"
                },
                {
                    "name": "StreamProofEnhanched",
                    "description": "Hides selected chat content during screen sharing.",
                    "authors": ["irritably"],
                    "source": "StreamProof/index.tsx"
                },
                {
                    "name": "Surveillance",
                    "description": "Monitors selected accounts and servers in a local dashboard. Depending on the settings, it can record chat and voice activity and keep message previews.",
                    "authors": ["irritably"],
                    "showPolicies": true
                },
                {
                    "name": "TypingFriends",
                    "description": "Shows when your friends are typing in places visible to the client.",
                    "authors": ["Xylen"],
                    "source": "typingFriends/index.tsx"
                },
                {
                    "name": "VoiceServerInfo",
                    "description": "Displays connection information about the voice relay, including its location and latency.",
                    "authors": ["irritably"],
                    "source": "voiceServerInfo/index.tsx"
                },
                {
                    "name": "WebRTCLeakPrevent",
                    "description": "Uses relay-only connections to limit IP exposure during voice calls.",
                    "authors": ["irritably"],
                    "source": "webRtcLeakPrevent/index.tsx"
                },
                {
                    "name": "YMusicSync",
                    "description": "Controls Yandex Music playback and shares activity through Discord.",
                    "authors": ["diram1x"],
                    "source": "yMusicSync.desktop/index.tsx"
                },
                {
                    "name": "ZeroWidthSanitizer",
                    "description": "Removes invisible characters that can be used to fingerprint messages.",
                    "authors": ["irritably"],
                    "source": "ZeroWidthSanitizer/index.ts"
                }
            ]
        }
    ]
};
