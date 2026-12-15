package com.example.ui.screens

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Logout
import androidx.compose.material.icons.filled.CameraAlt
import androidx.compose.material.icons.filled.ContentCopy
import androidx.compose.material.icons.filled.Diamond
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Phone
import androidx.compose.material.icons.filled.RecordVoiceOver
import androidx.compose.material.icons.filled.Shield
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material.icons.outlined.Diamond
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import com.example.model.AppTab
import com.example.model.UserAccount
import com.example.ui.theme.DarkBg
import com.example.ui.theme.DarkBorder
import com.example.ui.theme.DarkSurface
import com.example.ui.theme.DarkSurfaceElevated
import com.example.ui.theme.EmeraldAccent
import com.example.ui.theme.EmeraldLight
import com.example.ui.theme.GoldAccent
import com.example.ui.theme.GoldLight
import com.example.ui.theme.GoldSurface
import com.example.ui.theme.PurpleAccent
import com.example.ui.theme.PurpleLight
import com.example.ui.theme.RedEndCall
import com.example.ui.theme.TextMuted
import com.example.ui.theme.TextPrimary
import com.example.ui.theme.TextSecondary

@Composable
fun ProfileScreen(
    user: UserAccount,
    onOpenAuth: () -> Unit,
    onLogout: () -> Unit,
    onNavigateTab: (AppTab) -> Unit,
    onUpdateProfileImage: (String?) -> Unit = {}
) {
    val context = LocalContext.current
    val scrollState = rememberScrollState()

    val photoPickerLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.PickVisualMedia()
    ) { uri ->
        if (uri != null) {
            try {
                val takeFlags = android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION
                context.contentResolver.takePersistableUriPermission(uri, takeFlags)
            } catch (_: Exception) {
            }
            onUpdateProfileImage(uri.toString())
            Toast.makeText(context, "Profile photo updated from Gallery!", Toast.LENGTH_SHORT).show()
        }
    }

    val avatarGradients = listOf(
        Color(0xFF3B82F6),
        Color(0xFF10B981),
        Color(0xFF8B5CF6),
        Color(0xFFF59E0B),
        Color(0xFFEC4899)
    )
    val avatarColor = avatarGradients[user.avatarColorIndex % avatarGradients.size]

    var activeDialog by androidx.compose.runtime.remember { androidx.compose.runtime.mutableStateOf<String?>(null) }

    if (activeDialog != null) {
        androidx.compose.material3.AlertDialog(
            onDismissRequest = { activeDialog = null },
            title = {
                Text(
                    text = when(activeDialog) {
                        "PRIVACY" -> "Privacy Policy"
                        "TERMS" -> "Terms & Conditions"
                        "SAFETY" -> "Data Safety"
                        "BLOCKED" -> "Blocked Users"
                        else -> "Information"
                    },
                    color = TextPrimary,
                    fontWeight = FontWeight.Bold
                )
            },
            text = {
                Text(
                    text = when(activeDialog) {
                        "PRIVACY" -> "SpeakFree respects your privacy. We do not store or record any voice calls. All P2P audio sessions are encrypted end-to-end. Account emails are stored securely in Firebase Firestore solely for authentication."
                        "TERMS" -> "By using SpeakFree, you agree to maintain respectful, polite English conversation. Any abuse, harassment, or inappropriate behavior will result in an immediate and permanent account ban."
                        "SAFETY" -> "Data Safety: App collects email address for authentication and temporary matchmaking tokens. Signaling records are instantly deleted upon call connection. No data is shared with third parties."
                        "BLOCKED" -> "You currently have 0 blocked users. When you block someone during a call, their ID will appear here and they will no longer be able to match with you."
                        else -> ""
                    },
                    color = TextSecondary,
                    fontSize = 14.sp
                )
            },
            confirmButton = {
                androidx.compose.material3.TextButton(onClick = { activeDialog = null }) {
                    Text(text = "Close", color = EmeraldAccent, fontWeight = FontWeight.Bold)
                }
            },
            containerColor = DarkSurface,
            shape = RoundedCornerShape(20.dp)
        )
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(DarkBg)
            .verticalScroll(scrollState)
            .padding(horizontal = 20.dp, vertical = 8.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(
            text = "My Profile",
            color = TextPrimary,
            fontSize = 24.sp,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(top = 8.dp, bottom = 18.dp)
        )

        // Profile Avatar Card
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(22.dp))
                .background(DarkSurface)
                .border(1.dp, DarkBorder, RoundedCornerShape(22.dp))
                .padding(22.dp)
        ) {
            Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.fillMaxWidth()) {
                // Large Avatar with Gallery click picker
                Box(
                    contentAlignment = Alignment.Center,
                    modifier = Modifier
                        .size(96.dp)
                        .clip(CircleShape)
                        .clickable {
                            photoPickerLauncher.launch(
                                PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)
                            )
                        }
                ) {
                    Box(
                        contentAlignment = Alignment.Center,
                        modifier = Modifier
                            .fillMaxSize()
                            .clip(CircleShape)
                            .background(avatarColor.copy(alpha = 0.2f))
                            .border(3.dp, if (user.isSubscribed) GoldAccent else EmeraldLight, CircleShape)
                    ) {
                        if (!user.profileImageUri.isNullOrBlank()) {
                            AsyncImage(
                                model = user.profileImageUri,
                                contentDescription = "Profile Photo",
                                contentScale = ContentScale.Crop,
                                modifier = Modifier
                                    .fillMaxSize()
                                    .clip(CircleShape)
                            )
                        } else {
                            Text(
                                text = user.displayName.take(1).uppercase(),
                                color = if (user.isSubscribed) GoldLight else EmeraldLight,
                                fontSize = 38.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }

                    // Camera Badge at bottom-right
                    Box(
                        contentAlignment = Alignment.Center,
                        modifier = Modifier
                            .align(Alignment.BottomEnd)
                            .size(32.dp)
                            .clip(CircleShape)
                            .background(DarkSurfaceElevated)
                            .border(1.5.dp, EmeraldLight, CircleShape)
                    ) {
                        Icon(
                            imageVector = Icons.Default.CameraAlt,
                            contentDescription = "Pick from Gallery",
                            tint = EmeraldLight,
                            modifier = Modifier.size(16.dp)
                        )
                    }
                }

                if (!user.profileImageUri.isNullOrBlank()) {
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = "Remove Photo",
                        color = RedEndCall,
                        fontSize = 12.sp,
                        modifier = Modifier
                            .clip(RoundedCornerShape(6.dp))
                            .clickable {
                                onUpdateProfileImage(null)
                                Toast.makeText(context, "Profile photo removed", Toast.LENGTH_SHORT).show()
                            }
                            .padding(horizontal = 8.dp, vertical = 3.dp)
                    )
                }

                Spacer(modifier = Modifier.height(12.dp))

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.Center,
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp)
                ) {
                    Text(
                        text = user.displayName,
                        color = TextPrimary,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f, fill = false)
                    )
                    if (user.isSubscribed) {
                        Spacer(modifier = Modifier.width(8.dp))
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(6.dp))
                                .background(GoldSurface)
                                .border(1.dp, GoldAccent, RoundedCornerShape(6.dp))
                                .padding(horizontal = 8.dp, vertical = 3.dp)
                        ) {
                            Text(
                                text = "VIP PRO",
                                color = GoldLight,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                }

                Text(
                    text = when {
                        user.phoneNumber.isNotBlank() -> user.phoneNumber
                        user.isGuest -> "Guest Learner (Anonymous)"
                        user.email.isNotBlank() -> user.email
                        else -> "Registered Learner"
                    },
                    color = TextMuted,
                    fontSize = 13.sp,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.padding(top = 4.dp)
                )

                Spacer(modifier = Modifier.height(14.dp))
            }
        }

        Spacer(modifier = Modifier.height(18.dp))

        // Practice Statistics
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            StatCard(
                icon = Icons.Default.Phone,
                iconColor = EmeraldLight,
                value = "${user.totalCallsMade}",
                label = "Calls Practiced",
                modifier = Modifier.weight(1f)
            )
            StatCard(
                icon = Icons.Default.Timer,
                iconColor = PurpleLight,
                value = "${user.totalTalkTimeSeconds / 60}m",
                label = "Speaking Time",
                modifier = Modifier.weight(1f)
            )
        }

        Spacer(modifier = Modifier.height(18.dp))

        // VIP Plan Banner
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(18.dp))
                .background(if (user.isSubscribed) GoldSurface else DarkSurface)
                .border(1.dp, if (user.isSubscribed) GoldAccent else DarkBorder, RoundedCornerShape(18.dp))
                .clickable { onNavigateTab(AppTab.SUBSCRIPTION) }
                .padding(18.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Icon(
                        imageVector = Icons.Default.Diamond,
                        contentDescription = "VIP",
                        tint = GoldLight,
                        modifier = Modifier.size(26.dp)
                    )
                    Column {
                        Text(
                            text = if (user.isSubscribed) "VIP 5-Month Pass (Active)" else "₹100 5-Months VIP Plan",
                            color = GoldLight,
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = if (user.isSubscribed) "Expires: ${user.subscriptionExpiryDate}" else "Direct friend calling & text chat",
                            color = TextSecondary,
                            fontSize = 12.sp,
                            modifier = Modifier.padding(top = 1.dp)
                        )
                    }
                }
                Text(
                    text = if (user.isSubscribed) "Details ➔" else "Upgrade ➔",
                    color = GoldLight,
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Bold
                )
            }
        }

        Spacer(modifier = Modifier.height(18.dp))

        // Account / Login Action
        if (user.isGuest) {
            Box(
                contentAlignment = Alignment.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(14.dp))
                    .background(EmeraldAccent)
                    .clickable { onOpenAuth() }
                    .padding(vertical = 15.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Icon(
                        imageVector = Icons.Default.Person,
                        contentDescription = "Login",
                        tint = Color.Black,
                        modifier = Modifier.size(20.dp)
                    )
                    Text(
                        text = "Login / Sign Up",
                        color = Color.Black,
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        } else {
            Box(
                contentAlignment = Alignment.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(14.dp))
                    .background(DarkSurfaceElevated)
                    .border(1.dp, DarkBorder, RoundedCornerShape(14.dp))
                    .clickable { onLogout() }
                    .padding(vertical = 15.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.Logout,
                        contentDescription = "Logout",
                        tint = RedEndCall,
                        modifier = Modifier.size(20.dp)
                    )
                    Text(
                        text = "Logout (Switch to Guest)",
                        color = RedEndCall,
                        fontSize = 15.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Play Store Compliant Links: Privacy Policy, Terms & Conditions, Data Safety, Blocked Users, Support Mail
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(16.dp))
                .background(DarkSurface)
                .border(1.dp, DarkBorder, RoundedCornerShape(16.dp))
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { activeDialog = "PRIVACY" },
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(text = "Privacy Policy", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                Text(text = "View >", color = EmeraldAccent, fontSize = 13.sp)
            }
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { activeDialog = "TERMS" },
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(text = "Terms & Conditions", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                Text(text = "View >", color = EmeraldAccent, fontSize = 13.sp)
            }
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { activeDialog = "SAFETY" },
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(text = "Data Safety", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                Text(text = "Secure >", color = EmeraldAccent, fontSize = 13.sp)
            }
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { activeDialog = "BLOCKED" },
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(text = "Blocked Users", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                Text(text = "0 Blocked >", color = TextSecondary, fontSize = 13.sp)
            }
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { 
                        val emailIntent = android.content.Intent(android.content.Intent.ACTION_SENDTO).apply {
                            data = android.net.Uri.parse("mailto:support@speakfree.app?subject=SpeakFree%20Support")
                        }
                        runCatching { context.startActivity(emailIntent) }
                    },
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(text = "Support Mail", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                Text(text = "support@speakfree.app >", color = EmeraldAccent, fontSize = 13.sp)
            }
        }

        Spacer(modifier = Modifier.height(20.dp))

        Text(
            text = "SpeakFree v1.0 • HD Voice Connection",
            color = TextMuted,
            fontSize = 12.sp,
            modifier = Modifier.padding(bottom = 12.dp)
        )
    }
}

@Composable
fun StatCard(
    icon: ImageVector,
    iconColor: Color,
    value: String,
    label: String,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(16.dp))
            .background(DarkSurface)
            .border(1.dp, DarkBorder, RoundedCornerShape(16.dp))
            .padding(16.dp)
    ) {
        Column {
            Icon(
                imageVector = icon,
                contentDescription = label,
                tint = iconColor,
                modifier = Modifier.size(24.dp)
            )
            Spacer(modifier = Modifier.height(10.dp))
            Text(
                text = value,
                color = TextPrimary,
                fontSize = 20.sp,
                fontWeight = FontWeight.Bold
            )
            Text(
                text = label,
                color = TextMuted,
                fontSize = 13.sp,
                modifier = Modifier.padding(top = 2.dp)
            )
        }
    }
}
