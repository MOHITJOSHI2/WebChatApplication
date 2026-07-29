const friends = require("../models/friends");
const friendRequests = require("../models/initialFriends/friendRequests");

class Friend {
    async addFriend(ids) {
        return await friends.findOneAndUpdate(
            { user: ids._id },
            { $addToSet: { friends: ids.friend_id } },
            { upsert: true, new: true }
        );
    }

    //Get all the friends
    async getFriends(user_id) {
        return await friends.find({ user: user_id })
    }

    //Initial Friend Requests
    async friendRequests(ids) {
        return await friendRequests.findOneAndUpdate(
            { user: ids._id },
            { $addToSet: { friends: ids.friend_id } },
            { upsert: true, new: true }
        )
    }

    //Get all the friend Requests (received by user)
    async getFriendRequests(user_id) {
        return await friendRequests.find(
            { friends: user_id }
        )
    }

    //Get all sent friend Requests (sent BY user)
    async getSentFriendRequests(user_id) {
        return await friendRequests.find(
            { user: user_id }
        )
    }

    // Accept friendRequest or delete
    async deleteFriendRequest(ids) {
        return await friendRequests.findOneAndDelete({
            user: ids.friend_id,
            friends: ids._id
        })
    }
}

module.exports = new Friend()