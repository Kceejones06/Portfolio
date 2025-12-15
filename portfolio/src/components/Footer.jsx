import { FaTwitter, FaTiktok, FaGithub, FaLinkedin } from "react-icons/fa";

export function Footer() {
  return (
    <footer
      className="backdrop-blur-md border-t border-white/30 text-white px-6 py-8"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Social Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://x.com/kcee_jones?s=09"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition-colors"
          >
            <FaTwitter className="w-5 h-5" />
          </a>
          <a
            href="https://www.tiktok.com/@kcee__jones?_r=1&_d=ed0m4mic65f408&sec_uid=MS4wLjABAAAAg6uVmG_m3GAsmwfAbnZyqHnEsSzlVoO14KfPdkMxrc21VXVtKY1mP946CFfkpEGJ&share_author_id=6871096483133031429&sharer_language=en&source=h5_m&u_code=dec96l8a7ef7k3&timestamp=1764846404&user_id=6871096483133031429&sec_user_id=MS4wLjABAAAAg6uVmG_m3GAsmwfAbnZyqHnEsSzlVoO14KfPdkMxrc21VXVtKY1mP946CFfkpEGJ&item_author_type=1&utm_source=email&utm_campaign=client_share&utm_medium=android&share_iid=7559598662373394184&share_link_id=a23b146f-ee61-4460-a167-74e0fd615eb6&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb7360&social_share_type=5&enable_checksum=1
 "
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition-colors"
          >
            <FaTiktok className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/Kceejones06"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition-colors"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href="https://t.co/LjDzeldQwO"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition-colors"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
        </div>

        {/* Footer Text */}
        <p className="text-sm text-gray-200">
          &copy; 2025 <span className="font-semibold">Kceedev</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
