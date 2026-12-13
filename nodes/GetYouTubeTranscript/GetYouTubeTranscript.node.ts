import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { API_BASE_URL, waitForAiTranscript } from './aiTranscript';

export class GetYouTubeTranscript implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'GetYouTubeTranscript',
		name: 'getYouTubeTranscript',
		icon: {
			light: 'file:getyoutubetranscript.svg',
			dark: 'file:getyoutubetranscript.dark.svg',
		},
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Get YouTube transcripts, video, comment, search, channel and playlist data, plus TikTok transcripts, via the GetYouTubeTranscript API',
		defaults: {
			name: 'GetYouTubeTranscript',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'getYouTubeTranscriptApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: API_BASE_URL,
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Account', value: 'account' },
					{ name: 'Channel', value: 'channel' },
					{ name: 'Playlist', value: 'playlist' },
					{ name: 'Search', value: 'search' },
					{ name: 'Transcript', value: 'transcript' },
					{ name: 'Video', value: 'video' },
				],
				default: 'transcript',
			},

			// ---------------------------------------------------------------
			// Operation - Account
			// ---------------------------------------------------------------
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: { resource: ['account'] },
				},
				options: [
					{
						name: 'Get Credits',
						value: 'getCredits',
						action: 'Get credits',
						description: 'Check the remaining credit balance and plan for this key (free)',
						routing: {
							request: {
								method: 'GET',
								url: '/credits',
							},
						},
					},
				],
				default: 'getCredits',
			},

			// ---------------------------------------------------------------
			// Operation - Transcript
			// ---------------------------------------------------------------
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: { resource: ['transcript'] },
				},
				options: [
					{
						name: 'Get Transcript',
						value: 'getTranscript',
						action: 'Get transcript',
						description:
							'Get the transcript of a YouTube video (1 credit). With Mode Auto or Generate, an AI transcript for videos without captions (3 credits per minute of video).',
						routing: {
							request: {
								method: 'GET',
								url: '/transcript',
							},
							output: {
								postReceive: [waitForAiTranscript],
							},
						},
					},
					{
						name: 'Get Transcript Languages',
						value: 'getTranscriptLanguages',
						action: 'Get transcript languages',
						description:
							'List the caption languages a video offers, manual and auto-generated (1 credit). An empty list means captions are off.',
						routing: {
							request: {
								method: 'GET',
								url: '/transcript/languages',
							},
						},
					},
					{
						name: 'Get TikTok Transcript',
						value: 'getTikTokTranscript',
						action: 'Get a tiktok video transcript',
						description: "Get a TikTok video's captions with start times (1 credit, not charged if it has none)",
						routing: {
							request: {
								method: 'GET',
								url: '/tiktok/transcript',
							},
						},
					},
				],
				default: 'getTranscript',
			},

			// ---------------------------------------------------------------
			// Operation - Video
			// ---------------------------------------------------------------
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: { resource: ['video'] },
				},
				options: [
					{
						name: 'Get Related Videos',
						value: 'getRelatedVideos',
						action: 'Get related videos',
						description: 'Get the videos YouTube suggests next to a video (1 credit)',
						routing: {
							request: {
								method: 'GET',
								url: '/video/related',
							},
						},
					},
					{
						name: 'Get Video Comments',
						value: 'getVideoComments',
						action: 'Get video comments',
						description: "Get a page of a video's comments, top comments first (1 credit per page)",
						routing: {
							request: {
								method: 'GET',
								url: '/video/comments',
							},
						},
					},
					{
						name: 'Get Video Details',
						value: 'getVideoDetails',
						action: 'Get video details',
						description:
							"Get a video's title, description, channel, views, likes, upload date, duration, thumbnails and tags (1 credit)",
						routing: {
							request: {
								method: 'GET',
								url: '/video',
							},
						},
					},
					{
						name: 'Get Video Dislikes',
						value: 'getVideoDislikes',
						action: 'Get video dislikes',
						description: 'Get estimated likes and dislikes for a video (1 credit)',
						routing: {
							request: {
								method: 'GET',
								url: '/video/dislikes',
							},
						},
					},
				],
				default: 'getVideoDetails',
			},

			// ---------------------------------------------------------------
			// Operation - Search
			// ---------------------------------------------------------------
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: { resource: ['search'] },
				},
				options: [
					{
						name: 'Search YouTube',
						value: 'searchYoutube',
						action: 'Search videos or channels',
						description: 'Search YouTube for videos or channels (1 credit)',
						routing: {
							request: {
								method: 'GET',
								url: '/search',
							},
						},
					},
				],
				default: 'searchYoutube',
			},

			// ---------------------------------------------------------------
			// Operation - Channel
			// ---------------------------------------------------------------
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: { resource: ['channel'] },
				},
				options: [
					{
						name: 'Get Channel About',
						value: 'getChannelAbout',
						action: 'Get channel about',
						description:
							"Get a channel's About panel: exact lifetime views and video count, subscribers, join date, country and links (1 credit)",
						routing: {
							request: {
								method: 'GET',
								url: '/channel/about',
							},
						},
					},
					{
						name: 'Get Channel Banner',
						value: 'getChannelBanner',
						action: 'Get channel banner',
						description: "Get a channel's banner (original, largest and every crop size) and avatar (1 credit)",
						routing: {
							request: {
								method: 'GET',
								url: '/channel/banner',
							},
						},
					},
					{
						name: 'Get Channel History',
						value: 'getChannelHistory',
						action: 'Get channel history',
						description:
							"Get a channel's daily subscribers, views and video count over time, one point per UTC day from when we first saw it (1 credit)",
						routing: {
							request: {
								method: 'GET',
								url: '/channel/history',
							},
						},
					},
					{
						name: 'Get Channel Latest Videos',
						value: 'getChannelLatestVideos',
						action: 'Get channel latest videos',
						description: "Get a channel's details and its newest uploads (1 credit)",
						routing: {
							request: {
								method: 'GET',
								url: '/channel/latest',
							},
						},
					},
					{
						name: 'List Channel Playlists',
						value: 'listChannelPlaylists',
						action: 'List channel playlists',
						description: "List a channel's playlists, paginated (1 credit)",
						routing: {
							request: {
								method: 'GET',
								url: '/channel/playlists',
							},
						},
					},
					{
						name: 'List Channel Posts',
						value: 'listChannelPosts',
						action: 'List channel posts',
						description: "List a channel's community posts, paginated (1 credit)",
						routing: {
							request: {
								method: 'GET',
								url: '/channel/posts',
							},
						},
					},
					{
						name: 'List Channel Videos',
						value: 'listChannelVideos',
						action: 'List channel videos',
						description: 'List every video a channel has uploaded, paginated (1 credit)',
						routing: {
							request: {
								method: 'GET',
								url: '/channel/videos',
							},
						},
					},
					{
						name: 'Resolve Channel',
						value: 'resolveChannel',
						action: 'Resolve channel',
						description: 'Resolve a channel handle or URL to a channel ID (1 credit)',
						routing: {
							request: {
								method: 'GET',
								url: '/resolve',
							},
						},
					},
					{
						name: 'Search Channel Videos',
						value: 'searchChannelVideos',
						action: 'Search channel videos',
						description: "Search within a channel's videos (1 credit)",
						routing: {
							request: {
								method: 'GET',
								url: '/channel/search',
							},
						},
					},
				],
				default: 'getChannelLatestVideos',
			},

			// ---------------------------------------------------------------
			// Operation - Playlist
			// ---------------------------------------------------------------
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: { resource: ['playlist'] },
				},
				options: [
					{
						name: 'List Playlist Videos',
						value: 'listPlaylistVideos',
						action: 'List playlist videos',
						description: 'List every video in a playlist, paginated (1 credit)',
						routing: {
							request: {
								method: 'GET',
								url: '/playlist',
							},
						},
					},
				],
				default: 'listPlaylistVideos',
			},

			// ---------------------------------------------------------------
			// Fields - Get Transcript
			// ---------------------------------------------------------------
			{
				displayName: 'Video',
				name: 'v',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
				description: 'YouTube video URL (full or short) or an 11-character video ID',
				displayOptions: {
					show: { resource: ['transcript'], operation: ['getTranscript', 'getTranscriptLanguages'] },
				},
				routing: {
					send: { type: 'query', property: 'v' },
				},
			},
			{
				displayName: 'Language',
				name: 'language',
				type: 'string',
				default: '',
				placeholder: 'en',
				description:
					'Caption language code, e.g. "en", "es". Defaults to "en" if left empty. With Mode Auto or Generate, the language spoken in the video; leave empty to use the video\'s own audio language.',
				displayOptions: {
					show: { resource: ['transcript'], operation: ['getTranscript'] },
				},
				routing: {
					send: { type: 'query', property: 'language', value: '={{$value || undefined}}' },
				},
			},
			{
				displayName: 'Include Timestamps',
				name: 'timestamps',
				type: 'boolean',
				default: false,
				description: 'Whether to also return segments: one {start, duration, text} per caption line, times in seconds',
				displayOptions: {
					show: { resource: ['transcript'], operation: ['getTranscript'] },
				},
				routing: {
					send: { type: 'query', property: 'timestamps', value: '={{$value || undefined}}' },
				},
			},
			{
				displayName: 'Mode',
				name: 'mode',
				type: 'options',
				options: [
					{
						name: 'Auto',
						value: 'auto',
						description:
							'Captions if the video has any (1 credit), otherwise an AI speech-to-text transcript (3 credits per minute of video)',
					},
					{
						name: 'Generate',
						value: 'generate',
						description: 'Always an AI speech-to-text transcript (3 credits per minute of video, minimum 3)',
					},
					{
						name: 'Native',
						value: 'native',
						description: 'Captions only (1 credit)',
					},
				],
				default: 'native',
				description:
					'Where the transcript comes from. AI transcripts cost 3 credits per minute of video, rounded up, minimum 3, for videos up to 4 hours. Reading your own AI transcript again within 24 hours costs 0, and credits are refunded if it fails.',
				displayOptions: {
					show: { resource: ['transcript'], operation: ['getTranscript'] },
				},
				routing: {
					send: {
						type: 'query',
						property: 'mode',
						value: '={{$value === "native" ? undefined : $value}}',
					},
				},
			},
			{
				displayName: 'Max Wait (Seconds)',
				name: 'aiMaxWaitSeconds',
				type: 'number',
				typeOptions: { minValue: 0 },
				default: 600,
				description:
					'A long AI transcript is made in the background. Wait up to this many seconds for it, checking every 5 seconds (free). If it is not ready by then, or this is 0, the output is the job (job.job_id, job.status) to check later.',
				displayOptions: {
					show: { resource: ['transcript'], operation: ['getTranscript'], mode: ['auto', 'generate'] },
				},
			},

			// ---------------------------------------------------------------
			// Fields - Get TikTok Transcript
			// ---------------------------------------------------------------
			{
				displayName: 'TikTok Video',
				name: 'url',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://www.tiktok.com/@scout2015/video/6718335390845095173',
				description: 'TikTok video URL, short link (vm.tiktok.com/...), or numeric video ID',
				displayOptions: {
					show: { resource: ['transcript'], operation: ['getTikTokTranscript'] },
				},
				routing: {
					send: { type: 'query', property: 'url' },
				},
			},

			// ---------------------------------------------------------------
			// Fields - Video
			// ---------------------------------------------------------------
			{
				displayName: 'Video',
				name: 'v',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
				description: 'YouTube video URL (full or short) or an 11-character video ID',
				displayOptions: {
					show: { resource: ['video'] },
				},
				routing: {
					send: { type: 'query', property: 'v' },
				},
			},
			{
				displayName: 'Continuation',
				name: 'continuation',
				type: 'string',
				default: '',
				description:
					'Opaque continuation token from a previous response\'s "continuation_token", used with the same Video to fetch the next page of comments',
				displayOptions: {
					show: { resource: ['video'], operation: ['getVideoComments'] },
				},
				routing: {
					send: { type: 'query', property: 'continuation', value: '={{$value || undefined}}' },
				},
			},

			// ---------------------------------------------------------------
			// Fields - Search YouTube
			// ---------------------------------------------------------------
			{
				displayName: 'Query',
				name: 'q',
				type: 'string',
				default: '',
				placeholder: 'lofi beats',
				description: 'Search query. Required unless "Page Token" is set.',
				displayOptions: {
					show: { resource: ['search'], operation: ['searchYoutube'] },
				},
				routing: {
					send: { type: 'query', property: 'q', value: '={{$value || undefined}}' },
				},
			},
			{
				displayName: 'Page Token',
				name: 'pageCursor',
				type: 'string',
				default: '',
				description: 'Opaque continuation value from a previous response\'s "pagination.next_page_token", used to fetch the next page instead of a fresh "Query"',
				displayOptions: {
					show: { resource: ['search'], operation: ['searchYoutube'] },
				},
				routing: {
					send: { type: 'query', property: 'page_token', value: '={{$value || undefined}}' },
				},
			},
			{
				displayName: 'Options',
				name: 'searchOptions',
				type: 'collection',
				placeholder: 'Add Option',
				default: {},
				displayOptions: {
					show: { resource: ['search'], operation: ['searchYoutube'] },
				},
				options: [
					{
						displayName: 'Type',
						name: 'type',
						type: 'options',
						options: [
							{ name: 'Video', value: 'video' },
							{ name: 'Channel', value: 'channel' },
						],
						default: 'video',
						description: 'Restrict results to videos or channels - does not mix both',
						routing: {
							send: { type: 'query', property: 'type', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Country',
						name: 'country',
						type: 'string',
						default: '',
						placeholder: 'us',
						description: 'Two-letter region code, e.g. "us"',
						routing: {
							send: { type: 'query', property: 'country', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Language',
						name: 'language',
						type: 'string',
						default: '',
						placeholder: 'en',
						description: 'Result language hint, e.g. "en"',
						routing: {
							send: { type: 'query', property: 'language', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Limit',
						name: 'limit',
						type: 'number',
						typeOptions: { minValue: 1 },
						default: 50,
						description: 'Max number of results to return',
						routing: {
							send: { type: 'query', property: 'limit', value: '={{$value || undefined}}' },
						},
					},
				],
			},

			// ---------------------------------------------------------------
			// Fields - Resolve Channel
			// ---------------------------------------------------------------
			{
				displayName: 'Handle',
				name: 'handle',
				type: 'string',
				required: true,
				default: '',
				placeholder: '@mkbhd',
				description: 'Channel @handle, channel URL, or UC... channel ID.',
				displayOptions: {
					show: { resource: ['channel'], operation: ['resolveChannel'] },
				},
				routing: {
					send: { type: 'query', property: 'handle' },
				},
			},

			// ---------------------------------------------------------------
			// Fields - Get Channel Latest Videos, Banner, About, History
			// ---------------------------------------------------------------
			{
				displayName: 'Channel',
				name: 'channel',
				type: 'string',
				required: true,
				default: '',
				placeholder: '@mkbhd',
				description: 'Channel @handle, channel URL, or UC... channel ID.',
				displayOptions: {
					show: {
						resource: ['channel'],
						operation: [
							'getChannelLatestVideos',
							'getChannelBanner',
							'getChannelAbout',
							'getChannelHistory',
						],
					},
				},
				routing: {
					send: { type: 'query', property: 'channel' },
				},
			},
			{
				displayName: 'Days',
				name: 'days',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 3650 },
				default: 365,
				description:
					'How many days back to return (1-3650). History starts the day the channel was first looked up on GetYouTubeTranscript, so a new channel returns one point.',
				displayOptions: {
					show: { resource: ['channel'], operation: ['getChannelHistory'] },
				},
				routing: {
					send: { type: 'query', property: 'days', value: '={{$value || undefined}}' },
				},
			},

			// ---------------------------------------------------------------
			// Fields - Search Channel Videos
			// ---------------------------------------------------------------
			{
				displayName: 'Channel',
				name: 'channel',
				type: 'string',
				default: '',
				placeholder: '@mkbhd',
				description:
					'Channel @handle, URL, or UC... channel ID. Required (together with "Query") unless "Continuation" is set.',
				displayOptions: {
					show: { resource: ['channel'], operation: ['searchChannelVideos'] },
				},
				routing: {
					send: { type: 'query', property: 'channel', value: '={{$value || undefined}}' },
				},
			},
			{
				displayName: 'Query',
				name: 'q',
				type: 'string',
				default: '',
				placeholder: 'iphone review',
				description:
					'Query to search within the channel. Required (together with "Channel") unless "Continuation" is set.',
				displayOptions: {
					show: { resource: ['channel'], operation: ['searchChannelVideos'] },
				},
				routing: {
					send: { type: 'query', property: 'q', value: '={{$value || undefined}}' },
				},
			},
			{
				displayName: 'Continuation',
				name: 'continuation',
				type: 'string',
				default: '',
				description: 'Opaque continuation token from a previous response\'s "continuation_token", used to fetch the next page instead of a fresh search',
				displayOptions: {
					show: { resource: ['channel'], operation: ['searchChannelVideos'] },
				},
				routing: {
					send: { type: 'query', property: 'continuation', value: '={{$value || undefined}}' },
				},
			},

			// ---------------------------------------------------------------
			// Fields - List Channel Videos, Playlists, Posts
			// ---------------------------------------------------------------
			{
				displayName: 'Channel',
				name: 'channel',
				type: 'string',
				default: '',
				placeholder: '@mkbhd',
				description:
					'Channel @handle, URL, or UC... channel ID. Required unless "Continuation" is set.',
				displayOptions: {
					show: {
						resource: ['channel'],
						operation: ['listChannelVideos', 'listChannelPlaylists', 'listChannelPosts'],
					},
				},
				routing: {
					send: { type: 'query', property: 'channel', value: '={{$value || undefined}}' },
				},
			},
			{
				displayName: 'Continuation',
				name: 'continuation',
				type: 'string',
				default: '',
				description: 'Opaque continuation token from a previous response\'s "continuation_token", used to fetch the next page instead of the first page',
				displayOptions: {
					show: {
						resource: ['channel'],
						operation: ['listChannelVideos', 'listChannelPlaylists', 'listChannelPosts'],
					},
				},
				routing: {
					send: { type: 'query', property: 'continuation', value: '={{$value || undefined}}' },
				},
			},

			// ---------------------------------------------------------------
			// Fields - List Playlist Videos
			// ---------------------------------------------------------------
			{
				displayName: 'Playlist',
				name: 'list',
				type: 'string',
				default: '',
				placeholder: 'PLillGF-RfqbYE6Ik_EuXA2iZFcE082B3s',
				description: 'Playlist ID or URL. Required unless "Continuation" is set.',
				displayOptions: {
					show: { resource: ['playlist'], operation: ['listPlaylistVideos'] },
				},
				routing: {
					send: { type: 'query', property: 'list', value: '={{$value || undefined}}' },
				},
			},
			{
				displayName: 'Continuation',
				name: 'continuation',
				type: 'string',
				default: '',
				description: 'Opaque continuation token from a previous response\'s "continuation_token", used to fetch the next page instead of the first page',
				displayOptions: {
					show: { resource: ['playlist'], operation: ['listPlaylistVideos'] },
				},
				routing: {
					send: { type: 'query', property: 'continuation', value: '={{$value || undefined}}' },
				},
			},
		],
	};
}
