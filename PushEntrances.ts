export interface PushEntranceItem {
    access_assignment?: string;
    access_override?: boolean;
    blocked_at_read?: boolean;
    block_version?: number;
    last_sync_at?: string | null;
    uuid: string;
    validatorCode: string;
    timestamp: string;
    dateId: string | number | null;
};

export interface Request {
    changes: PushEntranceItem[],
    generalLogs?: any[],
    deviceUuid?: string,
    deviceName: string
}

export interface Response {
    failedEntrances: PushEntranceItem[]
};
