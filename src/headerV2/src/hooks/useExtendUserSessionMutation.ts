import {useMutation} from "@tanstack/react-query";
import {useNotificationsClient} from "@buerokratt-ria/notifications/react";
import apiDev from "../services/api-dev";
import type {UserInfo} from "../types/userInfo";

export type UseExtendUserSessionMutationOptions = {
    readonly onSuccess?: (userInfo: UserInfo) => void | Promise<void>;
};

export const useExtendUserSessionMutation = (
    {onSuccess}: UseExtendUserSessionMutationOptions = {},
) => {
    const {reconnect} = useNotificationsClient();

    return useMutation({
        mutationFn: async () => {
            await apiDev.post("session/extend", {});
            reconnect();

            const {data: {response: userInfo}} = await apiDev.get<{response: UserInfo}>("auth/jwt/userinfo");

            const expirationTimestamp = Number(userInfo.JWTExpirationTimestamp);
            if (Number.isFinite(expirationTimestamp) && expirationTimestamp > 0) {
                localStorage.setItem("exp", String(expirationTimestamp));
            }

            return userInfo;
        },
        onSuccess,
    });
};
