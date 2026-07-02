interface AuthState {
    isSignedIn : boolean;
    userName : string | null;
    userId : string | null;
}

type AuthContext = {
    isSignedIn : boolean;
    userName : string | null;
    userId : string | null;
    refreshAuth: () => Promise<boolean>;
    signIn : () => Promise<boolean>;
    signOut : () => Promise<boolean>;
}

interface DesignItem {
    id: string;
    name: string;
    sourceImage: string;
    renderedImage?: string;
    renderedPath?: string;
    sourcePath?: string;
    publicPath?: string;
    timestamp: number;
    updatedAt?: string;
    ownerId?: string | null;
    isPublic?: boolean;
}

interface HostingConfig {
    subdomain: string;
}

interface HostedAsset {
    url: string;
}

interface CreateProjectParams {
    item: DesignItem;
    visibility?: 'private' | 'public';
}

interface StoreHostedImageParams {
    hosting: HostingConfig | null;
    url: string;
    projectId: string;
    label: 'source' | 'rendered';
}

interface Generate3DViewParams {
    sourceImage: string;
}