import React from "react";
import css from "@/styles/ProfileView.module.css";
import FollowInfoBox from "./FollowInfoBox";
import { useUser } from "@clerk/nextjs";
import PostGenerator from "@/components/Post/PostGenerator";
import Posts from "@/components/Post/Posts";
import FriendsSuggestion from "@/components/FriendsSuggestion";
import FollowButton from "./FollowButton";

const ProfileBody = ({ userId }) => {
  const { user: currentUser } = useUser();
  const isCurrentUser = currentUser?.id === userId;
  return (
    <div className={css.profileBody}>
      <div className={css.left}>
        <div className={css.sticky}>
            {!isCurrentUser && <FollowButton id={userId} />}
          <FollowInfoBox id={userId} />
          <FriendsSuggestion />
        </div>
      </div>
      <div className={css.right}>
        {isCurrentUser && <PostGenerator />}
        <Posts id={userId} />
      </div>
    </div>
  );
};

export default ProfileBody;
